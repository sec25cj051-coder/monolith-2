import { prisma } from "../config/db";
import { AuditAction } from "@prisma/client";

export async function listReports(filters: {
  patientId?: string;
  status?: string;
  limit?: number;
  offset?: number;
}) {
  const where: any = {};
  if (filters.patientId) where.patientId = filters.patientId;
  if (filters.status) where.status = filters.status;
  return prisma.medicalReport.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: filters.limit ?? 50,
    skip: filters.offset ?? 0,
    include: { ocrResult: true, translations: true, uploadedBy: { select: { id: true, fullName: true, role: true } } },
  });
}

export async function createReport(data: {
  patientId: string;
  uploadedById: string;
  title: string;
  originalFileName: string;
  storedFilePath: string;
  fileSize: number;
  mimeType: string;
  reportType?: string;
  reportDate?: Date;
}) {
  const report = await prisma.medicalReport.create({
    data: {
      patientId: data.patientId,
      uploadedById: data.uploadedById,
      title: data.title,
      originalFileName: data.originalFileName,
      storedFilePath: data.storedFilePath,
      fileSize: data.fileSize,
      mimeType: data.mimeType,
      reportType: data.reportType,
      reportDate: data.reportDate,
    },
    include: { uploadedBy: { select: { id: true, fullName: true } } },
  });
  await prisma.auditLog.create({
    data: { userId: data.uploadedById, action: AuditAction.CREATE, entity: "MedicalReport", entityId: report.id, details: `Uploaded report "${data.title}"` },
  });
  return report;
}

export async function verifyRecord(data: {
  patientId: string;
  reportId?: string;
  title: string;
  summary?: string;
  originalText?: string;
  verifiedById: string;
}) {
  const record = await prisma.verifiedMedicalRecord.create({
    data: {
      patientId: data.patientId,
      reportId: data.reportId,
      title: data.title,
      summary: data.summary,
      originalText: data.originalText,
      verifiedById: data.verifiedById,
      verifiedAt: new Date(),
    },
    include: { patient: { select: { id: true, fullName: true } }, verifiedBy: { select: { id: true, fullName: true, role: true } } },
  });
  await prisma.auditLog.create({
    data: { userId: data.verifiedById, action: AuditAction.UPDATE, entity: "VerifiedMedicalRecord", entityId: record.id, details: `Verified record "${data.title}"` },
  });
  return record;
}

export async function listPatients(limit = 50, offset = 0) {
  return prisma.user.findMany({
    where: { role: "PATIENT", isActive: true },
    select: { id: true, email: true, fullName: true, phone: true, language: true, createdAt: true, patientProfile: true },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: offset,
  });
}

export async function getTimeline(patientId: string) {
  const [reports, prescriptions, intakes] = await Promise.all([
    prisma.medicalReport.findMany({ where: { patientId }, orderBy: { createdAt: "desc" }, take: 20 }),
    prisma.prescription.findMany({ where: { patientId }, orderBy: { createdAt: "desc" }, take: 20 }),
    prisma.medicineIntake.findMany({ where: { patientId }, orderBy: { scheduledAt: "desc" }, take: 30 }),
  ]);
  return { reports, prescriptions, intakes };
}

export async function detectDuplicateTests(patientId: string) {
  const reports = await prisma.medicalReport.findMany({
    where: { patientId },
    orderBy: { createdAt: "asc" },
  });
  const seen = new Map<string, { first: any; duplicates: any[] }>();
  for (const r of reports) {
    const key = (r.reportType ?? r.title).toLowerCase();
    if (!seen.has(key)) seen.set(key, { first: r, duplicates: [] });
    else seen.get(key)!.duplicates.push(r);
  }
  const alerts = [];
  for (const [key, { first, duplicates }] of seen) {
    if (duplicates.length > 0) {
      alerts.push({ testName: first.title, firstTestDate: first.createdAt, duplicates });
    }
  }
  return alerts;
}
