import { Request, Response } from "express";
import * as authService from "../services/auth.service";

export async function register(req: Request, res: Response) {
  const { email, password, fullName, phone, role, language } = req.body as any;
  const result = await authService.register({ email, password, fullName, phone, role, language });
  res.status(201).json(result);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as any;
  const result = await authService.login({ email, password }, req.ip);
  res.cookie("token", result.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json(result);
}

export async function me(req: Request, res: Response) {
  const user = await authService.getProfile(req.user!.id);
  res.json({ user });
}

export async function changeLanguage(req: Request, res: Response) {
  const { language } = req.body as any;
  const user = await authService.changeLanguage(req.user!.id, language);
  res.json({ user });
}

export async function logout(req: Request, res: Response) {
  res.clearCookie("token");
  res.json({ ok: true });
}
