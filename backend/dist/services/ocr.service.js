"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runOcr = runOcr;
exports.getOcrResult = getOcrResult;
exports.correctOcr = correctOcr;
const child_process_1 = require("child_process");
const util_1 = require("util");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const db_1 = require("../config/db");
const client_1 = require("@prisma/client");
const execFileAsync = (0, util_1.promisify)(child_process_1.execFile);
const LANG_MAP = {
    en: "eng",
    ta: "tam",
    hi: "hin",
};
async function runOcr(input) {
    const report = await db_1.prisma.medicalReport.findUnique({ where: { id: input.reportId } });
    if (!report) {
        const err = new Error("Report not found.");
        err.statusCode = 404;
        err.code = "report_not_found";
        throw err;
    }
    await db_1.prisma.medicalReport.update({
        where: { id: input.reportId },
        data: { status: "OCR_PENDING" },
    });
    let ocr = await db_1.prisma.ocrResult.findUnique({ where: { reportId: input.reportId } });
    const created = !ocr;
    if (!ocr) {
        ocr = await db_1.prisma.ocrResult.create({
            data: {
                reportId: input.reportId,
                processedById: input.processedById,
                selectedLanguages: input.selectedLanguages,
                status: "PROCESSING",
            },
        });
    }
    else {
        await db_1.prisma.ocrResult.update({
            where: { id: ocr.id },
            data: { status: "PROCESSING", selectedLanguages: input.selectedLanguages, processedById: input.processedById },
        });
    }
    const start = Date.now();
    let rawText = "";
    let detectedLanguage;
    let confidence;
    let errorMessage;
    let status = "COMPLETED";
    try {
        const result = await performOcr(report.storedFilePath, input.selectedLanguages);
        rawText = result.rawText;
        detectedLanguage = result.detectedLanguage;
        confidence = result.confidence;
    }
    catch (e) {
        status = "FAILED";
        errorMessage = e?.message ?? "OCR processing failed.";
    }
    const processingMs = Date.now() - start;
    await db_1.prisma.ocrResult.update({
        where: { id: ocr.id },
        data: {
            rawText,
            detectedLanguage: detectedLanguage,
            confidence,
            status: status,
            processingMs,
            errorMessage,
        },
    });
    await db_1.prisma.medicalReport.update({
        where: { id: input.reportId },
        data: {
            status: status === "COMPLETED" ? "OCR_COMPLETED" : "OCR_FAILED",
            detectedLanguage: detectedLanguage,
        },
    });
    await audit(input.processedById, client_1.AuditAction.OCR_RUN, "MedicalReport", input.reportId, `OCR ${status} (${processingMs}ms)`);
    return { rawText, detectedLanguage, confidence, processingMs };
}
async function performOcr(filePath, languages) {
    const langs = resolveLanguages(languages);
    const tessdataPrefix = "/usr/share/tesseract-ocr/5/tessdata";
    const envVars = { ...process.env, TESSDATA_PREFIX: tessdataPrefix };
    // If PDF, convert first page to PNG using pdftoppm
    let imagePath = filePath;
    const isPdf = path_1.default.extname(filePath).toLowerCase() === ".pdf";
    if (isPdf) {
        imagePath = filePath.replace(/\.pdf$/i, ".png");
        try {
            await execFileAsync("pdftoppm", ["-png", "-f", "1", "-l", "1", "-r", "300", filePath, imagePath.replace(/\.png$/, "")], { env: envVars, timeout: 120000 });
        }
        catch {
            // pdftoppm may produce page-N.png; find it
            const dir = path_1.default.dirname(filePath);
            const base = path_1.default.basename(filePath, ".pdf");
            const candidates = fs_1.default.readdirSync(dir).filter(f => f.startsWith(base) && f.endsWith(".png"));
            if (candidates.length)
                imagePath = path_1.default.join(dir, candidates[0]);
        }
    }
    const outBase = imagePath.replace(/\.(png|jpg|jpeg|pdf)$/i, "");
    const outTxt = `${outBase}.txt`;
    await execFileAsync("tesseract", [imagePath, outBase, "-l", langs.join("+"), "--psm", "3"], {
        env: envVars,
        timeout: 180000,
    });
    let text = "";
    if (fs_1.default.existsSync(outTxt)) {
        text = fs_1.default.readFileSync(outTxt, "utf8");
    }
    // Clean up temp png if we created one
    if (isPdf && imagePath !== filePath && fs_1.default.existsSync(imagePath)) {
        try {
            fs_1.default.unlinkSync(imagePath);
        }
        catch { }
    }
    if (fs_1.default.existsSync(outTxt)) {
        try {
            fs_1.default.unlinkSync(outTxt);
        }
        catch { }
    }
    // crude confidence: ratio of non-empty lines
    const lines = text.split("\n").filter(l => l.trim().length > 0);
    const confidence = lines.length > 0 ? Math.min(95, 60 + lines.length * 2) : 0;
    return {
        rawText: text.trim(),
        detectedLanguage: detectScript(text),
        confidence,
        processingMs: 0,
    };
}
function resolveLanguages(languages) {
    const parts = languages.split(/\s*\+\s*/).map(s => s.trim().toLowerCase());
    return parts.map(p => LANG_MAP[p] ?? p).filter(Boolean);
}
function detectScript(text) {
    if (!text || text.trim().length < 3)
        return undefined;
    const tamil = (text.match(/[\u0B80-\u0BFF]/g) ?? []).length;
    const hindi = (text.match(/[\u0900-\u097F]/g) ?? []).length;
    const latin = (text.match(/[A-Za-z]/g) ?? []).length;
    const total = text.length;
    if (tamil / total > 0.15)
        return "tam";
    if (hindi / total > 0.15)
        return "hin";
    if (latin / total > 0.3)
        return "eng";
    return undefined;
}
async function getOcrResult(reportId) {
    return db_1.prisma.ocrResult.findUnique({ where: { reportId }, include: { report: true, processedBy: true } });
}
async function correctOcr(ocrId, userId, correctedText, status) {
    const ocr = await db_1.prisma.ocrResult.update({
        where: { id: ocrId },
        data: {
            correctedText,
            verificationStatus: status,
        },
        include: { report: true },
    });
    await audit(userId, client_1.AuditAction.UPDATE, "OcrResult", ocrId, `Corrected OCR text, status=${status}`);
    return ocr;
}
//# sourceMappingURL=ocr.service.js.map