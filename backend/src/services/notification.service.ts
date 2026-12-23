import { prisma } from "../config/db";

export async function createNotification(data: {
  userId: string;
  type: string;
  title: string;
  message: string;
  language?: string;
  link?: string;
}) {
  return prisma.notification.create({
    data: {
      userId: data.userId,
      type: data.type as any,
      title: data.title,
      message: data.message,
      language: (data.language ?? "EN") as any,
      link: data.link,
    },
  });
}

export async function listNotifications(userId: string, limit = 50) {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function markRead(notificationId: string, userId: string) {
  return prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true, readAt: new Date() },
    select: { id: true, isRead: true },
  });
}
