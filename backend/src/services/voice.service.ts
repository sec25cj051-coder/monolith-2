export const VOICE_LANGUAGES = [
  { code: "en", label: "English", ttsLang: "en-US" },
  { code: "ta", label: "Tamil", ttsLang: "ta-IN" },
  { code: "hi", label: "Hindi", ttsLang: "hi-IN" },
];

export function voiceLangFor(code: string) {
  return VOICE_LANGUAGES.find((l) => l.code === code) ?? VOICE_LANGUAGES[0];
}

export const MEDICINE_VOICE_INSTRUCTIONS: Record<string, Record<string, string>> = {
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

export function voiceInstruction(code: string, key: string) {
  const dict = MEDICINE_VOICE_INSTRUCTIONS[code as keyof typeof MEDICINE_VOICE_INSTRUCTIONS];
  if (!dict) return MEDICINE_VOICE_INSTRUCTIONS.en.default;
  return dict[key] ?? dict.default;
}
