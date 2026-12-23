import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { env } from "../config/env";
import { prisma } from "../config/db";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
    language: string;
  };
}

export const JWT_SECRET = env.JWT_SECRET;

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.cookies?.token ?? req.headers.authorization?.replace(/^Bearer\s/i, "");
  if (!token) {
    return res.status(401).json({ error: "authentication_required", message: "Please sign in." });
  }
  try {
    const payload = verify(token, JWT_SECRET) as {
      id: string;
      email: string;
      role: string;
      language: string;
    };
    req.user = { id: payload.id, email: payload.email, role: payload.role, language: payload.language };
    next();
  } catch {
    return res.status(401).json({ error: "authentication_required", message: "Session expired or invalid. Please sign in again." });
  }
}

export function authorize(...allowedRoles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "authentication_required", message: "Please sign in." });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "permission_denied", message: "You are not authorised to perform this action." });
    }
    next();
  };
}

export async function auditLog({
  userId,
  action,
  entity,
  entityId,
  details,
  ipAddress,
}: {
  userId?: string;
  action: string;
  entity?: string;
  entityId?: string;
  details?: string;
  ipAddress?: string;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action: action as any,
        entity,
        entityId,
        details,
        ipAddress,
      },
    });
  } catch {
    // Never fail the main request because audit logging failed
  }
}
