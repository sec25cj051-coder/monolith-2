"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MEDICINE_VOICE_INSTRUCTIONS = exports.VOICE_LANGUAGES = void 0;
exports.voiceLangFor = voiceLangFor;
exports.voiceInstruction = voiceInstruction;
exports.VOICE_LANGUAGES = [
    { code: "en", label: "English", ttsLang: "en-US" },
    { code: "ta", label: "Tamil", ttsLang: "ta-IN" },
    { code: "hi", label: "Hindi", ttsLang: "hi-IN" },
];
function voiceLangFor(code) {
    return exports.VOICE_LANGUAGES.find((l) => l.code === code) ?? exports.VOICE_LANGUAGES[0];
}
exports.MEDICINE_VOICE_INSTRUCTIONS = {
    en: {
        default: "Take this medicine at the time prescribed by your doctor.",
        morning: "Take this medicine in the morning.",
        after_food: "Take this medicine after food.",
        before_food: "Take this medicine before food.",
        night: "Take this medicine at night.",
    },
    ta: {
        default: "இந்த மருந்தை மருத்துவர் குறிப்பிட்ட நேரத்தில் எடுத்துக்கொள்ளவும்.",
        morning: "இந்த மருந்தை காலையில் எடுத்துக்கொள்ளவும்.",
        after_food: "இந்த மருந்தை உணவின் பிறகு எடுத்துக்கொள்ளவும்.",
        before_food: "இந்த மருந்தை உண்பதற்கு முன் எடுத்துக்கொள்ளவும்.",
        night: "இந்த மருந்தை இரவில் எடுத்துக்கொள்ளவும்.",
    },
    hi: {
        default: "यह दवा डॉक्टर द्वारा बताए गए समय पर लें।",
        morning: "यह दवा सुबह लें।",
        after_food: "यह दवा खाने के बाद लें।",
        before_food: "यह दवा खाने से पहले लें।",
        night: "यह दवा रात को लें।",
    },
};
function voiceInstruction(code, key) {
    const dict = exports.MEDICINE_VOICE_INSTRUCTIONS[code];
    if (!dict)
        return exports.MEDICINE_VOICE_INSTRUCTIONS.en.default;
    return dict[key] ?? dict.default;
}
//# sourceMappingURL=voice.service.js.map