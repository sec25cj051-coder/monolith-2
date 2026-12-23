export declare function listReports(filters: {
    patientId?: string;
    status?: string;
    limit?: number;
    offset?: number;
}): Promise<({
    ocrResult: {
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
    } | null;
    translations: {
        id: string;
        createdAt: Date;
        status: string;
        reportId: string | null;
        engine: string;
        errorMessage: string | null;
        sourceText: string;
        translatedText: string;
        sourceLanguage: import(".prisma/client").$Enums.Language;
        targetLanguage: import(".prisma/client").$Enums.Language;
        createdById: string;
    }[];
    uploadedBy: {
        id: string;
        role: import(".prisma/client").$Enums.UserRole;
        fullName: string;
    };
} & {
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
})[]>;
export declare function createReport(data: {
    patientId: string;
    uploadedById: string;
    title: string;
    originalFileName: string;
    storedFilePath: string;
    fileSize: number;
    mimeType: string;
    reportType?: string;
    reportDate?: Date;
}): Promise<{
    uploadedBy: {
        id: string;
        fullName: string;
    };
} & {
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
}>;
export declare function verifyRecord(data: {
    patientId: string;
    reportId?: string;
    title: string;
    summary?: string;
    originalText?: string;
    verifiedById: string;
}): Promise<{
    patient: {
        id: string;
        fullName: string;
    };
    verifiedBy: {
        id: string;
        role: import(".prisma/client").$Enums.UserRole;
        fullName: string;
    };
} & {
    id: string;
    createdAt: Date;
    isActive: boolean;
    updatedAt: Date;
    patientId: string;
    title: string;
    summary: string | null;
    originalText: string | null;
    verifiedAt: Date;
    reportId: string | null;
    verifiedById: string;
}>;
export declare function listPatients(limit?: number, offset?: number): Promise<{
    patientProfile: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        dateOfBirth: Date | null;
        gender: string | null;
        bloodGroup: string | null;
        address: string | null;
        emergencyContact: string | null;
        emergencyPhone: string | null;
        medicalHistory: string | null;
    } | null;
    id: string;
    email: string;
    language: import(".prisma/client").$Enums.Language;
    createdAt: Date;
    fullName: string;
    phone: string | null;
}[]>;
export declare function getTimeline(patientId: string): Promise<{
    reports: {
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
    }[];
    prescriptions: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        title: string;
        status: import(".prisma/client").$Enums.PrescriptionStatus;
        doctorId: string;
        diagnosis: string | null;
        validFrom: Date | null;
        validUntil: Date | null;
    }[];
    intakes: {
        id: string;
        patientId: string;
        status: import(".prisma/client").$Enums.MedicineIntakeStatus;
        scheduleId: string;
        scheduledAt: Date;
        takenAt: Date | null;
        confirmedById: string | null;
        notes: string | null;
    }[];
}>;
export declare function detectDuplicateTests(patientId: string): Promise<{
    testName: any;
    firstTestDate: any;
    duplicates: any[];
}[]>;
//# sourceMappingURL=medical.service.d.ts.map