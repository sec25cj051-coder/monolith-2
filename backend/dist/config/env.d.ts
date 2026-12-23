export declare const env: {
    readonly PORT: number;
    readonly NODE_ENV: string;
    readonly DATABASE_URL: string;
    readonly JWT_SECRET: string;
    readonly JWT_EXPIRES_IN: string;
    readonly BCRYPT_SALT_ROUNDS: number;
    readonly UPLOAD_DIR: string;
    readonly MAX_FILE_SIZE_MB: number;
    readonly TESSERACT_PATH: string;
    readonly OCR_DEFAULT_LANGUAGES: string;
    readonly LIBRETRANSLATE_URL: string;
    readonly GEMINI_API_KEY: string;
    readonly ELEVENLABS_API_KEY: string;
    readonly CORS_ORIGIN: string[];
};
export declare function validateEnv(): void;
//# sourceMappingURL=env.d.ts.map