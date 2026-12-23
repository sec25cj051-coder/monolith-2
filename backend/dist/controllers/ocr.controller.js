"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.runOcr = runOcr;
exports.getOcrResult = getOcrResult;
exports.correctOcr = correctOcr;
const ocrService = __importStar(require("../services/ocr.service"));
async function runOcr(req, res) {
    const { reportId, selectedLanguages } = req.body;
    const result = await ocrService.runOcr({ reportId, processedById: req.user.id, selectedLanguages: selectedLanguages ?? "eng" });
    res.json({ result });
}
async function getOcrResult(req, res) {
    const { reportId } = req.params;
    const result = await ocrService.getOcrResult(reportId);
    if (!result)
        return res.status(404).json({ error: "ocr_not_found", message: "No OCR result for this report." });
    res.json({ result });
}
async function correctOcr(req, res) {
    const { ocrId } = req.params;
    const { correctedText, status } = req.body;
    const result = await ocrService.correctOcr(ocrId, req.user.id, correctedText, status);
    res.json({ result });
}
//# sourceMappingURL=ocr.controller.js.map