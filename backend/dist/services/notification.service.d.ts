export declare function createNotification(data: {
    userId: string;
    type: string;
    title: string;
    message: string;
    language?: string;
    link?: string;
}): Promise<{
    link: string | null;
    id: string;
    language: import(".prisma/client").$Enums.Language;
    userId: string;
    createdAt: Date;
    title: string;
    type: import(".prisma/client").$Enums.NotificationType;
    message: string;
    isRead: boolean;
    readAt: Date | null;
}>;
export declare function listNotifications(userId: string, limit?: number): Promise<{
    link: string | null;
    id: string;
    language: import(".prisma/client").$Enums.Language;
    userId: string;
    createdAt: Date;
    title: string;
    type: import(".prisma/client").$Enums.NotificationType;
    message: string;
    isRead: boolean;
    readAt: Date | null;
}[]>;
export declare function markRead(notificationId: string, userId: string): Promise<{
    id: string;
    isRead: boolean;
}>;
//# sourceMappingURL=notification.service.d.ts.map