import { Request, Response } from "express";
import * as notificationService from "../services/notification.service";

export async function listNotifications(req: Request, res: Response) {
  const limit = Number(req.query.limit ?? 50);
  const notifications = await notificationService.listNotifications(req.user!.id, limit);
  res.json({ notifications });
}

export async function markNotificationRead(req: Request, res: Response) {
  const { id } = req.params;
  const result = await notificationService.markRead(id, req.user!.id);
  res.json({ result });
}
