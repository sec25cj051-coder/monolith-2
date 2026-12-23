import { Request, Response } from "express";
import * as authService from "../services/auth.service";

export async function getProfile(req: Request, res: Response) {
  const user = await authService.getProfile(req.user!.id);
  res.json({ user });
}
