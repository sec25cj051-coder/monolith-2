import { Router } from "express";
import { authenticate } from "../middleware/auth";
import * as medicalController from "../controllers/medical.controller";

const router = Router();

router.get("/timeline/:patientId", authenticate, medicalController.getTimeline);
router.get("/patients", authenticate, medicalController.listPatients);
router.get("/duplicate-tests/:patientId", authenticate, medicalController.duplicateTests);

export default router;
