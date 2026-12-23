import { prisma } from "../config/db";

export async function createConsent(data: {
  patientId: string;
  requesterId: string;
  scope: string;
  expiresAt?: Date;
}) {
  return prisma.consentRecord.create({
    data: {
      patientId: data.patientId,
      requesterId: data.requesterId,
      scope: data.scope,
      expiresAt: data.expiresAt,
    },
  });
}

export async function hasConsent(patientId: string, requesterId: string, scope: string) {
  const record = await prisma.consentRecord.findFirst({
    where: {
      patientId,
      requesterId,
      scope,
      status: "GRANTED",
    },
    orderBy: { createdAt: "desc" },
  });
  if (!record) return false;
  if (record.expiresAt && record.expiresAt < new Date()) return false;
  return true;
}

export async function grantConsent(id: string) {
  return prisma.consentRecord.update({
    where: { id },
    data: { status: "GRANTED", grantedAt: new Date() },
  });
}

export async function revokeConsent(id: string) {
  return prisma.consentRecord.update({
    where: { id },
    data: { status: "REVOKED", revokedAt: new Date() },
  });
}
