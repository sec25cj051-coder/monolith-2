import { Request, Response } from "express";
import { prisma } from "../config/db";
import * as reportService from "../services/medical.service";

export async function listReports(req: Request, res: Response) {
  const patientId = req.query.patientId as string;
  const status = req.query.status as string;
  const limit = Number(req.query.limit ?? 50);
  const offset = Number(req.query.offset ?? 0);
  const reports = await reportService.listReports({ patientId, status, limit, offset });
  res.json({ reports });
}

export async function getReport(req: Request, res: Response) {
  const { id } = req.params;
  const report = await prisma.medicalReport.findUnique({
    where: { id },
    include: { ocrResult: true, translations: true, uploadedBy: { select: { id: true, fullName: true, role: true } } },
  });
  if (!report) return res.status(404).json({ error: "report_not_found", message: "Report not found." });
  res.json({ report });
}

export async function createReport(req: Request, res: Response) {
  const file = req.file as any;
  if (!file) {
    return res.status(400).json({ error: "file_required", message: "No file uploaded." });
  }
  const { patientId, title, reportType, reportDate } = req.body as any;
  const report = await reportService.createReport({
    patientId,
    uploadedById: req.user!.id,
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
