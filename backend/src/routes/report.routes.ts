import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";
import * as reportController from "../controllers/report.controller";
import { upload, handleUploadError } from "../middleware/upload";

const router = Router();

router.get("/", authenticate, reportController.listReports);
router.get("/:id", authenticate, reportController.getReport);
router.post(
  "/",
  authenticate,
  authorize("PATIENT", "CAREGIVER", "DOCTOR", "ASHA", "ADMIN"),
  upload.single("file"),
  handleUploadError,
  reportController.createReport
);

export default router;
