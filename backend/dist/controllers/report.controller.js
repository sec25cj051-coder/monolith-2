"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.listReports = listReports;
exports.getReport = getReport;
exports.createReport = createReport;
const db_1 = require("../config/db");
const reportService = __importStar(require("../services/medical.service"));
async function listReports(req, res) {
    const patientId = req.query.patientId;
    const status = req.query.status;
    const limit = Number(req.query.limit ?? 50);
    const offset = Number(req.query.offset ?? 0);
    const reports = await reportService.listReports({ patientId, status, limit, offset });
    res.json({ reports });
}
async function getReport(req, res) {
    const { id } = req.params;
    const report = await db_1.prisma.medicalReport.findUnique({
        where: { id },
        include: { ocrResult: true, translations: true, uploadedBy: { select: { id: true, fullName: true, role: true } } },
    });
    if (!report)
        return res.status(404).json({ error: "report_not_found", message: "Report not found." });
    res.json({ report });
}
async function createReport(req, res) {
    const file = req.file;
    if (!file) {
        return res.status(400).json({ error: "file_required", message: "No file uploaded." });
    }
    const { patientId, title, reportType, reportDate } = req.body;
    const report = await reportService.createReport({
        patientId,
        uploadedById: req.user.id,
        title,
        originalFileName: file.originalname,
        storedFilePath: file.path,
        fileSize: file.size,
        mimeType: file.mimetype,
        reportType,
        reportDate: reportDate ? new Date(reportDate) : undefined,
    });
    res.status(201).json({ report });
}
//# sourceMappingURL=report.controller.js.map