import { PrismaClient, UserRole, Language, ConsentStatus, ReportStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SALT = 10;

async function main() {
  const demoUsers = [
    {
      email: "patient@caretrail.in",
      password: "Patient@123",
      fullName: "Arul Patient",
      role: UserRole.PATIENT,
      language: Language.TA,
    },
    {
      email: "caregiver@caretrail.in",
      password: "Caregiver@123",
      fullName: "Meena Caregiver",
      role: UserRole.CAREGIVER,
      language: Language.EN,
    },
    {
      email: "doctor@caretrail.in",
      password: "Doctor@123",
      fullName: "Dr. Kavitha",
      role: UserRole.DOCTOR,
      language: Language.EN,
    },
    {
      email: "pharmacist@caretrail.in",
      password: "Pharmacist@123",
      fullName: "Sri Pharmacist",
      role: UserRole.PHARMACIST,
      language: Language.HI,
    },
    {
      email: "asha@caretrail.in",
      password: "Asha@123",
      fullName: "Rani ASHA",
      role: UserRole.ASHA,
      language: Language.TA,
    },
    {
      email: "admin@caretrail.in",
      password: "Admin@123",
      fullName: "Admin CareTrail",
      role: UserRole.ADMIN,
      language: Language.EN,
    },
  ];

  for (const u of demoUsers) {
    const existing = await prisma.user.findUnique({ where: { email: u.email } });
    if (existing) continue;
    const passwordHash = await bcrypt.hash(u.password, SALT);
    const user = await prisma.user.create({
      data: {
        email: u.email,
        passwordHash,
        fullName: u.fullName,
        role: u.role,
        language: u.language,
        isActive: true,
      },
    });
    // create role profile
    switch (u.role) {
      case UserRole.PATIENT:
        await prisma.patientProfile.create({ data: { userId: user.id } });
        break;
      case UserRole.CAREGIVER:
        await prisma.caregiverProfile.create({ data: { userId: user.id } });
        break;
      case UserRole.DOCTOR:
        await prisma.doctorProfile.create({ data: { userId: user.id } });
        break;
      case UserRole.PHARMACIST:
        await prisma.pharmacistProfile.create({ data: { userId: user.id } });
        break;
      case UserRole.ASHA:
        await prisma.ashaProfile.create({ data: { userId: user.id } });
        break;
      case UserRole.ADMIN:
        break;
    }
  }

  // Connect caregiver <-> patient
  const caregiver = await prisma.user.findUnique({ where: { email: "caregiver@caretrail.in" } });
  const patient = await prisma.user.findUnique({ where: { email: "patient@caretrail.in" } });
  if (caregiver && patient) {
    const existing = await prisma.caregiverConnection.findFirst({
      where: { giverId: caregiver.id, receiverId: patient.id },
    });
    if (!existing) {
      await prisma.caregiverConnection.create({
        data: {
          giverId: caregiver.id,
          receiverId: patient.id,
          status: "accepted",
          consentGranted: true,
        },
      });
    }
  }

  // Sample consent granted
  if (patient && caregiver) {
    const existingConsent = await prisma.consentRecord.findFirst({
      where: { patientId: patient.id, requesterId: caregiver.id, scope: "records" },
    });
    if (!existingConsent) {
      await prisma.consentRecord.create({
        data: {
          patientId: patient.id,
          requesterId: caregiver.id,
          scope: "records",
          status: ConsentStatus.GRANTED,
          grantedAt: new Date(),
        },
      });
    }
  }

  // eslint-disable-next-line no-console
  console.log("Seed complete. Demo accounts:");
  for (const u of demoUsers) {
    // eslint-disable-next-line no-console
    console.log(`  ${u.email} / ${u.password} (${u.role}, ${u.language})`);
  }
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
