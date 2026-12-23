"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
exports.changeLanguage = changeLanguage;
exports.getProfile = getProfile;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = require("jsonwebtoken");
const env_1 = require("../config/env");
const db_1 = require("../config/db");
const client_1 = require("@prisma/client");
async function register(input) {
    const existing = await db_1.prisma.user.findUnique({ where: { email: input.email } });
    if (existing) {
        const err = new Error("Email already registered.");
        err.statusCode = 409;
        err.code = "email_exists";
        throw err;
    }
    const passwordHash = await bcryptjs_1.default.hash(input.password, env_1.env.BCRYPT_SALT_ROUNDS);
    const role = (input.role ?? "PATIENT");
    const language = (input.language ?? "EN");
    const user = await db_1.prisma.user.create({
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
    await audit(user.id, client_1.AuditAction.CREATE, "User", user.id, "Registered new user");
    const token = signToken(user);
    return { user: publicUser(user), token };
}
async function login(input, ipAddress) {
    const user = await db_1.prisma.user.findUnique({ where: { email: input.email } });
    if (!user || !user.isActive) {
        const err = new Error("Invalid email or password.");
        err.statusCode = 401;
        err.code = "invalid_credentials";
        throw err;
    }
    const valid = await bcryptjs_1.default.compare(input.password, user.passwordHash);
    if (!valid) {
        const err = new Error("Invalid email or password.");
        err.statusCode = 401;
        err.code = "invalid_credentials";
        throw err;
    }
    await db_1.prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
    });
    await audit(user.id, client_1.AuditAction.LOGIN, "User", user.id, "User signed in", ipAddress);
    const token = signToken(user);
    return { user: publicUser(user), token };
}
async function changeLanguage(userId, language) {
    const lang = language.toUpperCase();
    if (!["EN", "TA", "HI"].includes(lang)) {
        const err = new Error("Unsupported language.");
        err.statusCode = 400;
        err.code = "unsupported_language";
        throw err;
    }
    const user = await db_1.prisma.user.update({
        where: { id: userId },
        data: { language: lang },
        select: { id: true, email: true, role: true, language: true },
    });
    await audit(userId, client_1.AuditAction.UPDATE, "User", userId, `Changed language to ${lang}`);
    return user;
}
async function getProfile(userId) {
    return db_1.prisma.user.findUnique({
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
function signToken(user) {
    return (0, jsonwebtoken_1.sign)({ id: user.id, email: user.email, role: user.role, language: user.language }, env_1.env.JWT_SECRET, { expiresIn: env_1.env.JWT_EXPIRES_IN, subject: user.id });
}
function publicUser(user) {
    const { passwordHash, ...rest } = user;
    return rest;
}
async function createProfile(user, role) {
    const data = { userId: user.id };
    switch (role) {
        case "PATIENT":
            await db_1.prisma.patientProfile.create({ data });
            break;
        case "CAREGIVER":
            await db_1.prisma.caregiverProfile.create({ data });
            break;
        case "DOCTOR":
            await db_1.prisma.doctorProfile.create({ data });
            break;
        case "PHARMACIST":
            await db_1.prisma.pharmacistProfile.create({ data });
            break;
        case "ASHA":
            await db_1.prisma.ashaProfile.create({ data });
            break;
        case "ADMIN": break;
    }
}
async function audit(userId, action, entity, entityId, details, ipAddress) {
    try {
        await db_1.prisma.auditLog.create({ data: { userId, action, entity, entityId, details, ipAddress } });
    }
    catch { }
}
//# sourceMappingURL=auth.service.js.map