"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createConsent = createConsent;
exports.hasConsent = hasConsent;
exports.grantConsent = grantConsent;
exports.revokeConsent = revokeConsent;
const db_1 = require("../config/db");
async function createConsent(data) {
    return db_1.prisma.consentRecord.create({
        data: {
            patientId: data.patientId,
            requesterId: data.requesterId,
            scope: data.scope,
            expiresAt: data.expiresAt,
        },
    });
}
async function hasConsent(patientId, requesterId, scope) {
    const record = await db_1.prisma.consentRecord.findFirst({
        where: {
            patientId,
            requesterId,
            scope,
            status: "GRANTED",
        },
        orderBy: { createdAt: "desc" },
    });
    if (!record)
        return false;
    if (record.expiresAt && record.expiresAt < new Date())
        return false;
    return true;
}
async function grantConsent(id) {
    return db_1.prisma.consentRecord.update({
        where: { id },
        data: { status: "GRANTED", grantedAt: new Date() },
    });
}
async function revokeConsent(id) {
    return db_1.prisma.consentRecord.update({
        where: { id },
        data: { status: "REVOKED", revokedAt: new Date() },
    });
}
//# sourceMappingURL=consent.service.js.map