export interface OcrInput {
    reportId: string;
    processedById: string;
    selectedLanguages: string;
}
export interface OcrResultData {
    rawText: string;
    detectedLanguage?: string;
    confidence?: number;
    processingMs: number;
}
export declare function runOcr(input: OcrInput): Promise<OcrResultData>;
export declare function getOcrResult(reportId: string): Promise<({
    report: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        uploadedById: string;
        title: string;
        originalFileName: string;
        storedFilePath: string;
        fileSize: number;
        mimeType: string;
        reportType: string | null;
        reportDate: Date | null;
        status: import(".prisma/client").$Enums.ReportStatus;
        detectedLanguage: import(".prisma/client").$Enums.Language | null;
    };
    processedBy: {
        id: string;
        email: string;
        role: import(".prisma/client").$Enums.UserRole;
        language: import(".prisma/client").$Enums.Language;
        createdAt: Date;
        passwordHash: string;
        fullName: string;
        phone: string | null;
        isActive: boolean;
        emailVerified: boolean;
        lastLoginAt: Date | null;
        updatedAt: Date;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: import(".prisma/client").$Enums.OcrStatus;
    detectedLanguage: import(".prisma/client").$Enums.Language | null;
    reportId: string;
    processedById: string;
    selectedLanguages: string;
    rawText: string;
    correctedText: string | null;
    confidence: number | null;
    verificationStatus: import(".prisma/client").$Enums.VerificationStatus;
    engine: string;
    processingMs: number | null;
    errorMessage: string | null;
}) | null>;
export declare function correctOcr(ocrId: string, userId: string, correctedText: string, status: string): Promise<{
    report: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        uploadedById: string;
        title: string;
        originalFileName: string;
        storedFilePath: string;
        fileSize: number;
        mimeType: string;
        reportType: string | null;
        reportDate: Date | null;
        status: import(".prisma/client").$Enums.ReportStatus;
        detectedLanguage: import(".prisma/client").$Enums.Language | null;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: import(".prisma/client").$Enums.OcrStatus;
    detectedLanguage: import(".prisma/client").$Enums.Language | null;
    reportId: string;
    processedById: string;
    selectedLanguages: string;
    rawText: string;
    correctedText: string | null;
    confidence: number | null;
    verificationStatus: import(".prisma/client").$Enums.VerificationStatus;
    engine: string;
    processingMs: number | null;
    errorMessage: string | null;
}>;
//# sourceMappingURL=ocr.service.d.ts.map