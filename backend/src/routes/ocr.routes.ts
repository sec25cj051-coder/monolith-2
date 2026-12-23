import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";
import * as ocrController from "../controllers/ocr.controller";

const router = Router();

router.post(
  "/run",
  authenticate,
  authorize("PATIENT", "CAREGIVER", "DOCTOR", "ASHA", "ADMIN"),
  ocrController.runOcr
);
router.get("/report/:reportId", authenticate, ocrController.getOcrResult);
router.post("/:ocrId/correct", authenticate, authorize("DOCTOR", "ADMIN"), ocrController.correctOcr);

export default router;
