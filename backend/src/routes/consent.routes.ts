import { Router } from "express";
import { authenticate } from "../middleware/auth";
import * as consentController from "../controllers/consent.controller";

const router = Router();

router.post("/", authenticate, consentController.createConsent);
router.get("/check", authenticate, consentController.checkConsent);
router.post("/:id/grant", authenticate, consentController.grantConsent);
router.post("/:id/revoke", authenticate, consentController.revokeConsent);

export default router;
