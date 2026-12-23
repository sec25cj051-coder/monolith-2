export type Lang = "EN" | "TA" | "HI";
export interface TranslationInput {
    sourceText: string;
    sourceLanguage: Lang;
    targetLanguage: Lang;
    createdById: string;
    reportId?: string;
}
export interface TranslationResult {
    id: string;
    sourceText: string;
    translatedText: string;
    sourceLanguage: Lang;
    targetLanguage: Lang;
    engine: string;
    status: string;
}
export declare function translate(input: TranslationInput): Promise<TranslationResult>;
export declare function getTranslationHistory(userId: string, limit?: number): Promise<({
    report: {
        id: string;
        title: string;
    } | null;
} & {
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
})[]>;
//# sourceMappingURL=translation.service.d.ts.map