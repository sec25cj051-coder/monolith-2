import { Request, Response } from "express";
import * as voiceService from "../services/voice.service";

export async function voiceLanguages(_req: Request, res: Response) {
  res.json({ languages: voiceService.VOICE_LANGUAGES });
}

export async function voiceInstruction(req: Request, res: Response) {
  const { code, key } = req.query as any;
  const instruction = voiceService.voiceInstruction(code, key);
  res.json({ code, key, instruction });
}
