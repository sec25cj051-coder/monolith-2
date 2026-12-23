"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listConnections = listConnections;
exports.acceptConnection = acceptConnection;
exports.createConnection = createConnection;
const db_1 = require("../config/db");
async function listConnections(caregiverId) {
    return db_1.prisma.caregiverConnection.findMany({
        where: { giverId: caregiverId },
        include: {
            receiver: { select: { id: true, email: true, fullName: true, language: true, patientProfile: true } },
        },
        orderBy: { createdAt: "desc" },
    });
}
async function acceptConnection(connectionId, caregiverId) {
    return db_1.prisma.caregiverConnection.update({
        where: { id: connectionId, giverId: caregiverId },
        data: { status: "accepted" },
        include: { receiver: { select: { id: true, fullName: true } } },
    });
}
async function createConnection(data) {
    const existing = await db_1.prisma.caregiverConnection.findFirst({
        where: { giverId: data.giverId, receiverId: data.receiverId },
    });
    if (existing)
        return existing;
    return db_1.prisma.caregiverConnection.create({ data });
}
//# sourceMappingURL=caregiver.service.js.map