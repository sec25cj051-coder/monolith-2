"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_SECRET = void 0;
exports.authenticate = authenticate;
exports.authorize = authorize;
exports.auditLog = auditLog;
const jsonwebtoken_1 = require("jsonwebtoken");
const env_1 = require("../config/env");
const db_1 = require("../config/db");
exports.JWT_SECRET = env_1.env.JWT_SECRET;
function authenticate(req, res, next) {
    const token = req.cookies?.token ?? req.headers.authorization?.replace(/^Bearer\s/i, "");
    if (!token) {
        return res.status(401).json({ error: "authentication_required", message: "Please sign in." });
    }
    try {
        const payload = (0, jsonwebtoken_1.verify)(token, exports.JWT_SECRET);
        req.user = { id: payload.id, email: payload.email, role: payload.role, language: payload.language };
        next();
    }
    catch {
        return res.status(401).json({ error: "authentication_required", message: "Session expired or invalid. Please sign in again." });
    }
}
function authorize(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: "authentication_required", message: "Please sign in." });
        }
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ error: "permission_denied", message: "You are not authorised to perform this action." });
        }
        next();
    };
}
async function auditLog({ userId, action, entity, entityId, details, ipAddress, }) {
    try {
        await db_1.prisma.auditLog.create({
            data: {
                userId,
                action: action,
                entity,
                entityId,
                details,
                ipAddress,
            },
        });
    }
    catch {
        // Never fail the main request because audit logging failed
    }
}
//# sourceMappingURL=auth.js.map