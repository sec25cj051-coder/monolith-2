"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.translate = translate;
exports.getTranslationHistory = getTranslationHistory;
const db_1 = require("../config/db");
const env_1 = require("../config/env");
const PAIRS = {
    EN_TA: true, TA_EN: true,
    EN_HI: true, HI_EN: true,
    TA_HI: true, HI_TA: true,
};
function pairKey(s, t) {
    return `${s}_${t}`;
}
async function translate(input) {
    if (input.sourceLanguage === input.targetLanguage) {
        const err = new Error("Source and target languages must differ.");
        err.statusCode = 400;
        err.code = "same_language";
        throw err;
    }
    if (!PAIRS[pairKey(input.sourceLanguage, input.targetLanguage)]) {
        const err = new Error("Unsupported language pair.");
        err.statusCode = 400;
        err.code = "unsupported_pair";
        throw err;
    }
    let translatedText;
    let engine;
    let status;
    let errorMessage;
    try {
        const result = await performTranslation(input.sourceText, input.sourceLanguage, input.targetLanguage);
        translatedText = result.text;
        engine = result.engine;
        status = "completed";
    }
    catch (e) {
        translatedText = "";
        engine = "none";
        status = "failed";
        errorMessage = e?.message ?? "Translation failed.";
    }
    const record = await db_1.prisma.translation.create({
        data: {
            sourceText: input.sourceText,
            translatedText,
            sourceLanguage: input.sourceLanguage,
            targetLanguage: input.targetLanguage,
            engine,
            status,
            errorMessage,
            reportId: input.reportId,
            createdById: input.createdById,
        },
    });
    return {
        id: record.id,
        sourceText: record.sourceText,
        translatedText: record.translatedText,
        sourceLanguage: record.sourceLanguage,
        targetLanguage: record.targetLanguage,
        engine: record.engine,
        status: record.status,
    };
}
async function getTranslationHistory(userId, limit = 50) {
    return db_1.prisma.translation.findMany({
        where: { createdById: userId },
        orderBy: { createdAt: "desc" },
        take: limit,
        include: { report: { select: { id: true, title: true } } },
    });
}
async function performTranslation(text, source, target) {
    // 1. Optional LibreTranslate (configured by operator, not mandatory)
    if (env_1.env.LIBRETRANSLATE_URL) {
        try {
            const res = await fetch(`${env_1.env.LIBRETRANSLATE_URL}/translate`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    q: text,
                    source: source.toLowerCase(),
                    target: target.toLowerCase(),
                    format: "text",
                }),
            });
            if (res.ok) {
                const json = await res.json();
                if (json.translatedText && json.translatedText !== text) {
                    return { text: json.translatedText, engine: "libretranslate" };
                }
            }
        }
        catch { }
    }
    // 2. Local dictionary for critical medical microcopy
    const local = localTranslate(text, source, target);
    if (local !== text) {
        return { text: local, engine: "local" };
    }
    // 3. No reliable translation available — be explicit, never claim success
    throw new Error("No translation engine available for this language pair.");
}
/**
 * Local dictionary for critical medical microcopy.
 * Medicine names, dosages, measurements, dates and units are preserved unchanged
 * (they are never replaced by dictionary entries).
 */
const DICT = {
    EN_TA: {
        "Take this medicine at the time prescribed by your doctor.": "இந்த மருந்தை மருத்துவர் குறிப்பிட்ட நேரத்தில் எடுத்துக்கொள்ளவும்.",
        "Take one tablet after food.": "உண்பத்திற்குப் பிறகு ஒரு மாத்திரையை எடுத்துக்கொள்ளவும்.",
        "Do not miss a dose.": "மருந்து தவறாமை எடுத்துக்கொள்ளுங்கள்.",
        "Morning": "காலை",
        "Afternoon": "மதியம்",
        "Evening": "மாலை",
        "Night": "இரவு",
        "Before food": "உண்பதற்கு முன்",
        "After food": "உணpowiedல் பிறகு",
        "Take this medicine twice a day.": "இந்த மருந்தை நாள் రెండு முறை எடுத்துக்கொள்ளவும்.",
        "Take this medicine three times a day.": "இந்த மருந்தை நாள் மூன்று முறை எடுத்துக்கொள்ளவும்.",
        "Store in a cool, dry place.": "இதை குளிர்ந்த, வறண்ட இடத்தில் சேமிக்கவும்.",
        "Keep out of reach of children.": "குழந்தைகளிடம் கிடைக்காமல் வைக்கவும்.",
        "Consult your doctor if symptoms persist.": "அசௌகியம் தொடர்ந்தால் மருத்துவரை சந்திக்கவும்.",
    },
    TA_EN: {
        "காலை": "Morning",
        "மதியம்": "Afternoon",
        "மாலை": "Evening",
        "இரவு": "Night",
        "உண்பதற்கு முன்": "Before food",
        "உணவின் பிறகு": "After food",
        "இந்த மருந்தை மருத்துவர் குறிப்பிட்ட நேரத்தில் எடுத்துக்கொள்ளவும்.": "Take this medicine at the time prescribed by your doctor.",
        "மருந்து தவறாமை எடுத்துக்கொள்ளுங்கள்.": "Do not miss a dose.",
    },
    EN_HI: {
        "Take this medicine at the time prescribed by your doctor.": "यह दवा डॉक्टर द्वारा बताए गए समय पर लें।",
        "Take one tablet after food.": "खाने के बाद एक गोली लें।",
        "Do not miss a dose.": "खुराक न छोड़ें।",
        "Morning": "सुबह",
        "Afternoon": "दोपहर",
        "Evening": "शाम",
        "Night": "रात",
        "Before food": "खाने से पहले",
        "After food": "खाने के बाद",
        "Take this medicine twice a day.": "यह दवा दिन में दो बार लें।",
        "Take this medicine three times a day.": "यह दवा दिन में तीन बार लें।",
        "Store in a cool, dry place.": "इसे ठंडी और सूखी जगह पर रखें।",
        "Keep out of reach of children.": "इसे बच्चों की पहुँच से दूर रखें।",
        "Consult your doctor if symptoms persist.": "लक्षण बने रहने पर अपने डॉक्टर से परामर्श लें।",
    },
    HI_EN: {
        "सुबह": "Morning",
        "दोपहर": "Afternoon",
        "शाम": "Evening",
        "रात": "Night",
        "खाने से पहले": "Before food",
        "खाने के बाद": "After food",
        "यह दवा डॉक्टर द्वारा बताए गए समय पर लें।": "Take this medicine at the time prescribed by your doctor.",
        "खुराक न छोड़ें।": "Do not miss a dose.",
    },
    TA_HI: {
        "காலை": "सुबह",
        "மதியம்": "दोपहर",
        "மாலை": "शाम",
        "இரவு": "रात",
        "உண்பதற்கு முன்": "खाने से पहले",
        "உணவின் பிறகு": "खाने के बाद",
    },
    HI_TA: {
        "सुबह": "காலை",
        "दोपहर": "மதியம்",
        "शाम": "மாலை",
        "रात": "இரவு",
        "खाने से पहले": "உண்பதற்கு முன்",
        "खाने के बाद": "உணவின் பிறகு",
    },
};
function localTranslate(text, source, target) {
    const key = `${source}_${target}`;
    const dict = DICT[key];
    if (!dict)
        return text;
    if (dict[text])
        return dict[text];
    let out = text;
    const entries = Object.entries(dict).sort((a, b) => b[0].length - a[0].length);
    for (const [src, tgt] of entries) {
        const regex = new RegExp(escapeRegExp(src), "g");
        out = out.replace(regex, tgt);
    }
    return out === text ? text : out;
}
function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
//# sourceMappingURL=translation.service.js.map