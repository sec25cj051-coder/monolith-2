import { Router } from "express";
import { authenticate } from "../middleware/auth";
import * as translationController from "../controllers/translation.controller";

const router = Router();

router.post("/", authenticate, translationController.translate);
router.get("/history", authenticate, translationController.translationHistory);

export default router;
