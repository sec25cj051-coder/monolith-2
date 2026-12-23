import { prisma } from "../config/db";

export async function listConnections(caregiverId: string) {
  return prisma.caregiverConnection.findMany({
    where: { giverId: caregiverId },
    include: {
      receiver: { select: { id: true, email: true, fullName: true, language: true, patientProfile: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function acceptConnection(connectionId: string, caregiverId: string) {
  return prisma.caregiverConnection.update({
    where: { id: connectionId, giverId: caregiverId },
    data: { status: "accepted" },
    include: { receiver: { select: { id: true, fullName: true } } },
  });
}

export async function createConnection(data: { giverId: string; receiverId: string }) {
  const existing = await prisma.caregiverConnection.findFirst({
    where: { giverId: data.giverId, receiverId: data.receiverId },
  });
  if (existing) return existing;
  return prisma.caregiverConnection.create({ data });
}
