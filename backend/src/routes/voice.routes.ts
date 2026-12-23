import { Router } from "express";
import * as voiceController from "../controllers/voice.controller";

const router = Router();

router.get("/languages", voiceController.voiceLanguages);
router.get("/instruction", voiceController.voiceInstruction);

export default router;
