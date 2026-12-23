import { Request, Response } from "express";
import * as ocrService from "../services/ocr.service";

export async function runOcr(req: Request, res: Response) {
  const { reportId, selectedLanguages } = req.body as any;
  const result = await ocrService.runOcr({ reportId, processedById: req.user!.id, selectedLanguages: selectedLanguages ?? "eng" });
  res.json({ result });
}

export async function getOcrResult(req: Request, res: Response) {
  const { reportId } = req.params;
  const result = await ocrService.getOcrResult(reportId);
  if (!result) return res.status(404).json({ error: "ocr_not_found", message: "No OCR result for this report." });
  res.json({ result });
}

export async function correctOcr(req: Request, res: Response) {
  const { ocrId } = req.params;
  const { correctedText, status } = req.body as any;
  const result = await ocrService.correctOcr(ocrId, req.user!.id, correctedText, status);
  res.json({ result });
}
