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
exports.register = register;
exports.login = login;
exports.me = me;
exports.changeLanguage = changeLanguage;
exports.logout = logout;
const authService = __importStar(require("../services/auth.service"));
async function register(req, res) {
    const { email, password, fullName, phone, role, language } = req.body;
    const result = await authService.register({ email, password, fullName, phone, role, language });
    res.status(201).json(result);
}
async function login(req, res) {
    const { email, password } = req.body;
    const result = await authService.login({ email, password }, req.ip);
    res.cookie("token", result.token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json(result);
}
async function me(req, res) {
    const user = await authService.getProfile(req.user.id);
    res.json({ user });
}
async function changeLanguage(req, res) {
    const { language } = req.body;
    const user = await authService.changeLanguage(req.user.id, language);
    res.json({ user });
}
async function logout(req, res) {
    res.clearCookie("token");
    res.json({ ok: true });
}
//# sourceMappingURL=auth.controller.js.map