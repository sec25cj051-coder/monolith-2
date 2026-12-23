import { Request, Response } from "express";
import * as medicalService from "../services/medical.service";

export async function getTimeline(req: Request, res: Response) {
  const { patientId } = req.params;
  const timeline = await medicalService.getTimeline(patientId);
  res.json({ timeline });
}

export async function listPatients(req: Request, res: Response) {
  const limit = Number(req.query.limit ?? 50);
  const offset = Number(req.query.offset ?? 0);
  const patients = await medicalService.listPatients(limit, offset);
  res.json({ patients });
}

export async function duplicateTests(req: Request, res: Response) {
  const { patientId } = req.params;
  const alerts = await medicalService.detectDuplicateTests(patientId);
  res.json({ alerts });
}
