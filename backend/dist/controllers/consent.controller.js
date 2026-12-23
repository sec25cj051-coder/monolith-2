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
exports.createConsent = createConsent;
exports.checkConsent = checkConsent;
exports.grantConsent = grantConsent;
exports.revokeConsent = revokeConsent;
const consentService = __importStar(require("../services/consent.service"));
async function createConsent(req, res) {
    const { patientId, requesterId, scope, expiresAt } = req.body;
    const record = await consentService.createConsent({ patientId, requesterId, scope, expiresAt: expiresAt ? new Date(expiresAt) : undefined });
    res.status(201).json({ record });
}
async function checkConsent(req, res) {
    const { patientId, requesterId, scope } = req.query;
    const ok = await consentService.hasConsent(patientId, requesterId, scope);
    res.json({ consent: ok });
}
async function grantConsent(req, res) {
    const { id } = req.params;
    const record = await consentService.grantConsent(id);
    res.json({ record });
}
async function revokeConsent(req, res) {
    const { id } = req.params;
    const record = await consentService.revokeConsent(id);
    res.json({ record });
}
//# sourceMappingURL=consent.controller.js.map