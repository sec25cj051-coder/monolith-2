export declare const VOICE_LANGUAGES: {
    code: string;
    label: string;
    ttsLang: string;
}[];
export declare function voiceLangFor(code: string): {
    code: string;
    label: string;
    ttsLang: string;
};
export declare const MEDICINE_VOICE_INSTRUCTIONS: Record<string, Record<string, string>>;
export declare function voiceInstruction(code: string, key: string): string;
//# sourceMappingURL=voice.service.d.ts.map