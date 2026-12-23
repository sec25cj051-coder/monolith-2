"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
exports.validateEnv = validateEnv;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    PORT: Number(process.env.PORT ?? 4000),
    NODE_ENV: process.env.NODE_ENV ?? "development",
    DATABASE_URL: process.env.DATABASE_URL ?? "",
    JWT_SECRET: process.env.JWT_SECRET ?? "dev-secret-change-me",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? "7d",
    BCRYPT_SALT_ROUNDS: Number(process.env.BCRYPT_SALT_ROUNDS ?? 10),
    UPLOAD_DIR: process.env.UPLOAD_DIR ?? "../uploads",
    MAX_FILE_SIZE_MB: Number(process.env.MAX_FILE_SIZE_MB ?? 10),
    TESSERACT_PATH: process.env.TESSERACT_PATH ?? "tesseract",
    OCR_DEFAULT_LANGUAGES: process.env.OCR_DEFAULT_LANGUAGES ?? "eng",
    LIBRETRANSLATE_URL: process.env.LIBRETRANSLATE_URL ?? "",
    GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? "",
    ELEVENLABS_API_KEY: process.env.ELEVENLABS_API_KEY ?? "",
    CORS_ORIGIN: (process.env.CORS_ORIGIN ?? "*").split(","),
};
function validateEnv() {
    const missing = [];
    if (!exports.env.DATABASE_URL)
        missing.push("DATABASE_URL");
    if (!exports.env.JWT_SECRET || exports.env.JWT_SECRET.length < 16)
        missing.push("JWT_SECRET (>=16 chars)");
    if (missing.length) {
        throw new Error(`Missing required env: ${missing.join(", ")}`);
    }
}
//# sourceMappingURL=env.js.map