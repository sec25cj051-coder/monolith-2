import { Router } from "express";
import { authenticate } from "../middleware/auth";
import * as notificationController from "../controllers/notification.controller";

const router = Router();

router.get("/", authenticate, notificationController.listNotifications);
router.post("/:id/read", authenticate, notificationController.markNotificationRead);

export default router;
