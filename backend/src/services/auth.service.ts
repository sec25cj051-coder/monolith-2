import bcrypt from "bcryptjs";
import { sign } from "jsonwebtoken";
import { env } from "../config/env";
import { prisma } from "../config/db";
import { AuditAction } from "@prisma/client";

export interface RegisterInput {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  role?: string;
  language?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export async function register(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    const err: any = new Error("Email already registered.");
    err.statusCode = 409;
    err.code = "email_exists";
    throw err;
  }

  const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_SALT_ROUNDS);
  const role = (input.role ?? "PATIENT") as any;
  const language = (input.language ?? "EN") as any;

  const user = await prisma.user.create({
    data: {
      email: input.email,
      passwordHash,
      fullName: input.fullName,
      phone: input.phone,
      role,
      language,
    },
  });

  await createProfile(user, role);
  await audit(user.id, AuditAction.CREATE, "User", user.id, "Registered new user");

  const token = signToken(user);
  return { user: publicUser(user), token };
}

export async function login(input: LoginInput, ipAddress?: string) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || !user.isActive) {
    const err: any = new Error("Invalid email or password.");
    err.statusCode = 401;
    err.code = "invalid_credentials";
    throw err;
  }

  const valid = await bcrypt.compare(input.password, user.passwordHash);
  if (!valid) {
    const err: any = new Error("Invalid email or password.");
    err.statusCode = 401;
    err.code = "invalid_credentials";
    throw err;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });
  await audit(user.id, AuditAction.LOGIN, "User", user.id, "User signed in", ipAddress);

  const token = signToken(user);
  return { user: publicUser(user), token };
}

export async function changeLanguage(userId: string, language: string) {
  const lang = language.toUpperCase() as any;
  if (!["EN", "TA", "HI"].includes(lang)) {
    const err: any = new Error("Unsupported language.");
    err.statusCode = 400;
    err.code = "unsupported_language";
    throw err;
  }
  const user = await prisma.user.update({
    where: { id: userId },
    data: { language: lang },
    select: { id: true, email: true, role: true, language: true },
  });
  await audit(userId, AuditAction.UPDATE, "User", userId, `Changed language to ${lang}`);
  return user;
}

export async function getProfile(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, email: true, fullName: true, phone: true, role: true,
      language: true, isActive: true, emailVerified: true, lastLoginAt: true,
      createdAt: true,
      patientProfile: true, caregiverProfile: true, doctorProfile: true,
      pharmacistProfile: true, ashaProfile: true,
    },
  });
}

function signToken(user: any) {
  return sign(
    { id: user.id, email: user.email, role: user.role, language: user.language },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN, subject: user.id }
  );
}

function publicUser(user: any) {
  const { passwordHash, ...rest } = user;
  return rest;
}

async function createProfile(user: any, role: string) {
  const data: any = { userId: user.id };
  switch (role) {
    case "PATIENT": await prisma.patientProfile.create({ data }); break;
    case "CAREGIVER": await prisma.caregiverProfile.create({ data }); break;
    case "DOCTOR": await prisma.doctorProfile.create({ data }); break;
    case "PHARMACIST": await prisma.pharmacistProfile.create({ data }); break;
    case "ASHA": await prisma.ashaProfile.create({ data }); break;
    case "ADMIN": break;
  }
}

async function audit(userId: string, action: AuditAction, entity?: string, entityId?: string, details?: string, ipAddress?: string) {
  try {
    await prisma.auditLog.create({ data: { userId, action, entity, entityId, details, ipAddress } });
  } catch {}
}
