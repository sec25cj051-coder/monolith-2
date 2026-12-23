import { execFile } from "child_process";
import { promisify } from "util";
import path from "path";
import fs from "fs";
import { env } from "../config/env";
import { prisma } from "../config/db";
import { AuditAction } from "@prisma/client";

const execFileAsync = promisify(execFile);

const LANG_MAP: Record<string, string> = {
  en: "eng",
  ta: "tam",
  hi: "hin",
};

export interface OcrInput {
  reportId: string;
  processedById: string;
  selectedLanguages: string;
}

export interface OcrResultData {
  rawText: string;
  detectedLanguage?: string;
  confidence?: number;
  processingMs: number;
}

export async function runOcr(input: OcrInput): Promise<OcrResultData> {
  const report = await prisma.medicalReport.findUnique({ where: { id: input.reportId } });
  if (!report) {
    const err: any = new Error("Report not found.");
    err.statusCode = 404;
    err.code = "report_not_found";
    throw err;
  }

  await prisma.medicalReport.update({
    where: { id: input.reportId },
    data: { status: "OCR_PENDING" },
  });

  let ocr = await prisma.ocrResult.findUnique({ where: { reportId: input.reportId } });
  const created = !ocr;
  if (!ocr) {
    ocr = await prisma.ocrResult.create({
      data: {
        reportId: input.reportId,
        processedById: input.processedById,
        selectedLanguages: input.selectedLanguages,
        status: "PROCESSING",
      },
    });
  } else {
    await prisma.ocrResult.update({
      where: { id: ocr.id },
      data: { status: "PROCESSING", selectedLanguages: input.selectedLanguages, processedById: input.processedById },
    });
  }

  const start = Date.now();
  let rawText = "";
  let detectedLanguage: string | undefined;
  let confidence: number | undefined;
  let errorMessage: string | undefined;
  let status: string = "COMPLETED";

  try {
    const result = await performOcr(report.storedFilePath, input.selectedLanguages);
    rawText = result.rawText;
    detectedLanguage = result.detectedLanguage;
    confidence = result.confidence;
  } catch (e: any) {
    status = "FAILED";
    errorMessage = e?.message ?? "OCR processing failed.";
  }

  const processingMs = Date.now() - start;

  await prisma.ocrResult.update({
    where: { id: ocr.id },
    data: {
      rawText,
      detectedLanguage: detectedLanguage as any,
      confidence,
      status: status as any,
      processingMs,
      errorMessage,
    },
  });

  await prisma.medicalReport.update({
    where: { id: input.reportId },
    data: {
      status: status === "COMPLETED" ? "OCR_COMPLETED" : "OCR_FAILED",
      detectedLanguage: detectedLanguage as any,
    },
  });

  await audit(input.processedById, AuditAction.OCR_RUN, "MedicalReport", input.reportId, `OCR ${status} (${processingMs}ms)`);

  return { rawText, detectedLanguage, confidence, processingMs };
}

async function performOcr(filePath: string, languages: string): Promise<OcrResultData> {
  const langs = resolveLanguages(languages);
  const tessdataPrefix = "/usr/share/tesseract-ocr/5/tessdata";
  const envVars = { ...process.env, TESSDATA_PREFIX: tessdataPrefix };

  // If PDF, convert first page to PNG using pdftoppm
  let imagePath = filePath;
  const isPdf = path.extname(filePath).toLowerCase() === ".pdf";
  if (isPdf) {
    imagePath = filePath.replace(/\.pdf$/i, ".png");
    try {
      await execFileAsync("pdftoppm", ["-png", "-f", "1", "-l", "1", "-r", "300", filePath, imagePath.replace(/\.png$/, "")], { env: envVars, timeout: 120000 });
    } catch {
      // pdftoppm may produce page-N.png; find it
      const dir = path.dirname(filePath);
      const base = path.basename(filePath, ".pdf");
      const candidates = fs.readdirSync(dir).filter(f => f.startsWith(base) && f.endsWith(".png"));
      if (candidates.length) imagePath = path.join(dir, candidates[0]);
    }
  }

  const outBase = imagePath.replace(/\.(png|jpg|jpeg|pdf)$/i, "");
  const outTxt = `${outBase}.txt`;

  await execFileAsync("tesseract", [imagePath, outBase, "-l", langs.join("+"), "--psm", "3"], {
    env: envVars,
    timeout: 180000,
  });

  let text = "";
  if (fs.existsSync(outTxt)) {
    text = fs.readFileSync(outTxt, "utf8");
  }

  // Clean up temp png if we created one
  if (isPdf && imagePath !== filePath && fs.existsSync(imagePath)) {
    try { fs.unlinkSync(imagePath); } catch {}
  }
  if (fs.existsSync(outTxt)) { try { fs.unlinkSync(outTxt); } catch {} }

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

function resolveLanguages(languages: string): string[] {
  const parts = languages.split(/\s*\+\s*/).map(s => s.trim().toLowerCase());
  return parts.map(p => LANG_MAP[p] ?? p).filter(Boolean);
}

function detectScript(text: string): string | undefined {
  if (!text || text.trim().length < 3) return undefined;
  const tamil = (text.match(/[\u0B80-\u0BFF]/g) ?? []).length;
  const hindi = (text.match(/[\u0900-\u097F]/g) ?? []).length;
  const latin = (text.match(/[A-Za-z]/g) ?? []).length;
  const total = text.length;
  if (tamil / total > 0.15) return "tam";
  if (hindi / total > 0.15) return "hin";
  if (latin / total > 0.3) return "eng";
  return undefined;
}

export async function getOcrResult(reportId: string) {
  return prisma.ocrResult.findUnique({ where: { reportId }, include: { report: true, processedBy: true } });
}

export async function correctOcr(ocrId: string, userId: string, correctedText: string, status: string) {
  const ocr = await prisma.ocrResult.update({
    where: { id: ocrId },
    data: {
      correctedText,
      verificationStatus: status as any,
    },
    include: { report: true },
  });
  await audit(userId, AuditAction.UPDATE, "OcrResult", ocrId, `Corrected OCR text, status=${status}`);
  return ocr;
}
