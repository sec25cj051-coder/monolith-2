import { Request, Response } from "express";
import * as translationService from "../services/translation.service";

export async function translate(req: Request, res: Response) {
  const { sourceText, sourceLanguage, targetLanguage, reportId } = req.body as any;
  const result = await translationService.translate({
    sourceText,
    sourceLanguage,
    targetLanguage,
    createdById: req.user!.id,
    reportId,
  });
  res.json({ result });
}

export async function translationHistory(req: Request, res: Response) {
  const limit = Number(req.query.limit ?? 50);
  const history = await translationService.getTranslationHistory(req.user!.id, limit);
  res.json({ history });
}
