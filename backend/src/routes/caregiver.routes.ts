import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";
import * as caregiverController from "../controllers/caregiver.controller";

const router = Router();

router.get("/connections", authenticate, authorize("CAREGIVER"), caregiverController.listConnections);
router.post("/connections", authenticate, authorize("CAREGIVER"), caregiverController.createConnection);
router.post("/connections/:id/accept", authenticate, authorize("CAREGIVER"), caregiverController.acceptConnection);

export default router;
