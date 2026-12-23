import { Request, Response } from "express";
import * as consentService from "../services/consent.service";

export async function createConsent(req: Request, res: Response) {
  const { patientId, requesterId, scope, expiresAt } = req.body as any;
  const record = await consentService.createConsent({ patientId, requesterId, scope, expiresAt: expiresAt ? new Date(expiresAt) : undefined });
  res.status(201).json({ record });
}

export async function checkConsent(req: Request, res: Response) {
  const { patientId, requesterId, scope } = req.query as any;
  const ok = await consentService.hasConsent(patientId, requesterId, scope);
  res.json({ consent: ok });
}

export async function grantConsent(req: Request, res: Response) {
  const { id } = req.params;
  const record = await consentService.grantConsent(id);
  res.json({ record });
}

export async function revokeConsent(req: Request, res: Response) {
  const { id } = req.params;
  const record = await consentService.revokeConsent(id);
  res.json({ record });
}
