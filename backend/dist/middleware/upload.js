"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadRoot = exports.handleUploadError = exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const env_1 = require("../config/env");
const uploadRoot = path_1.default.resolve(__dirname, env_1.env.UPLOAD_DIR);
exports.uploadRoot = uploadRoot;
fs_1.default.mkdirSync(uploadRoot, { recursive: true });
const ALLOWED_MIMES = new Set([
    "image/jpeg",
    "image/jpg",
    "image/png",
    "application/pdf",
]);
const MAX_BYTES = env_1.env.MAX_FILE_SIZE_MB * 1024 * 1024;
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadRoot),
    filename: (_req, file, cb) => {
        const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
        const prefix = Date.now() + "-" + Math.random().toString(36).slice(2, 10);
        cb(null, `${prefix}_${safe}`);
    },
});
exports.upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: MAX_BYTES },
    fileFilter: (_req, file, cb) => {
        if (!ALLOWED_MIMES.has(file.mimetype)) {
            return cb(new Error("unsupported_file_type"));
        }
        cb(null, true);
    },
});
const handleUploadError = (err, _req, res, next) => {
    if (err instanceof multer_1.default.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({ error: "file_too_large", message: `File exceeds ${env_1.env.MAX_FILE_SIZE_MB} MB.` });
        }
        return res.status(400).json({ error: "upload_error", message: err.message });
    }
    if (err?.message === "unsupported_file_type") {
        return res.status(400).json({ error: "unsupported_file_type", message: "Only JPG, PNG and PDF files are accepted." });
    }
    next(err);
};
exports.handleUploadError = handleUploadError;
//# sourceMappingURL=upload.js.map