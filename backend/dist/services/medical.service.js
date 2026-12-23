"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listReports = listReports;
exports.createReport = createReport;
exports.verifyRecord = verifyRecord;
exports.listPatients = listPatients;
exports.getTimeline = getTimeline;
exports.detectDuplicateTests = detectDuplicateTests;
const db_1 = require("../config/db");
const client_1 = require("@prisma/client");
async function listReports(filters) {
    const where = {};
    if (filters.patientId)
        where.patientId = filters.patientId;
    if (filters.status)
        where.status = filters.status;
    return db_1.prisma.medicalReport.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: filters.limit ?? 50,
        skip: filters.offset ?? 0,
        include: { ocrResult: true, translations: true, uploadedBy: { select: { id: true, fullName: true, role: true } } },
    });
}
async function createReport(data) {
    const report = await db_1.prisma.medicalReport.create({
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
    await db_1.prisma.auditLog.create({
        data: { userId: data.uploadedById, action: client_1.AuditAction.CREATE, entity: "MedicalReport", entityId: report.id, details: `Uploaded report "${data.title}"` },
    });
    return report;
}
async function verifyRecord(data) {
    const record = await db_1.prisma.verifiedMedicalRecord.create({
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
    await db_1.prisma.auditLog.create({
        data: { userId: data.verifiedById, action: client_1.AuditAction.UPDATE, entity: "VerifiedMedicalRecord", entityId: record.id, details: `Verified record "${data.title}"` },
    });
    return record;
}
async function listPatients(limit = 50, offset = 0) {
    return db_1.prisma.user.findMany({
        where: { role: "PATIENT", isActive: true },
        select: { id: true, email: true, fullName: true, phone: true, language: true, createdAt: true, patientProfile: true },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
    });
}
async function getTimeline(patientId) {
    const [reports, prescriptions, intakes] = await Promise.all([
        db_1.prisma.medicalReport.findMany({ where: { patientId }, orderBy: { createdAt: "desc" }, take: 20 }),
        db_1.prisma.prescription.findMany({ where: { patientId }, orderBy: { createdAt: "desc" }, take: 20 }),
        db_1.prisma.medicineIntake.findMany({ where: { patientId }, orderBy: { scheduledAt: "desc" }, take: 30 }),
    ]);
    return { reports, prescriptions, intakes };
}
async function detectDuplicateTests(patientId) {
    const reports = await db_1.prisma.medicalReport.findMany({
        where: { patientId },
        orderBy: { createdAt: "asc" },
    });
    const seen = new Map();
    for (const r of reports) {
        const key = (r.reportType ?? r.title).toLowerCase();
        if (!seen.has(key))
            seen.set(key, { first: r, duplicates: [] });
        else
            seen.get(key).duplicates.push(r);
    }
    const alerts = [];
    for (const [key, { first, duplicates }] of seen) {
        if (duplicates.length > 0) {
            alerts.push({ testName: first.title, firstTestDate: first.createdAt, duplicates });
        }
    }
    return alerts;
}
//# sourceMappingURL=medical.service.js.map