import multer from "multer";
import path from "path";
import fs from "fs";
import { env } from "../config/env";

const uploadRoot = path.resolve(__dirname, env.UPLOAD_DIR);
fs.mkdirSync(uploadRoot, { recursive: true });

const ALLOWED_MIMES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/pdf",
]);

const MAX_BYTES = env.MAX_FILE_SIZE_MB * 1024 * 1024;

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadRoot),
  filename: (_req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    const prefix = Date.now() + "-" + Math.random().toString(36).slice(2, 10);
    cb(null, `${prefix}_${safe}`);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: MAX_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIMES.has(file.mimetype)) {
      return cb(new Error("unsupported_file_type"));
    }
    cb(null, true);
  },
});

export const handleUploadError = (err: any, _req: any, res: any, next: any) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "file_too_large", message: `File exceeds ${env.MAX_FILE_SIZE_MB} MB.` });
    }
    return res.status(400).json({ error: "upload_error", message: err.message });
  }
  if (err?.message === "unsupported_file_type") {
    return res.status(400).json({ error: "unsupported_file_type", message: "Only JPG, PNG and PDF files are accepted." });
  }
  next(err);
};

export { uploadRoot };
