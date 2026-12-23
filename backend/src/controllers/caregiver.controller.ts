import { Request, Response } from "express";
import * as caregiverService from "../services/caregiver.service";

export async function listConnections(req: Request, res: Response) {
  const connections = await caregiverService.listConnections(req.user!.id);
  res.json({ connections });
}

export async function createConnection(req: Request, res: Response) {
  const { receiverId } = req.body as any;
  const connection = await caregiverService.createConnection({ giverId: req.user!.id, receiverId });
  res.status(201).json({ connection });
}

export async function acceptConnection(req: Request, res: Response) {
  const { id } = req.params;
  const connection = await caregiverService.acceptConnection(id, req.user!.id);
  res.json({ connection });
}
