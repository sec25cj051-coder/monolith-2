"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNotification = createNotification;
exports.listNotifications = listNotifications;
exports.markRead = markRead;
const db_1 = require("../config/db");
async function createNotification(data) {
    return db_1.prisma.notification.create({
        data: {
            userId: data.userId,
            type: data.type,
            title: data.title,
            message: data.message,
            language: (data.language ?? "EN"),
            link: data.link,
        },
    });
}
async function listNotifications(userId, limit = 50) {
    return db_1.prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: limit,
    });
}
async function markRead(notificationId, userId) {
    return db_1.prisma.notification.update({
        where: { id: notificationId },
        data: { isRead: true, readAt: new Date() },
        select: { id: true, isRead: true },
    });
}
//# sourceMappingURL=notification.service.js.map