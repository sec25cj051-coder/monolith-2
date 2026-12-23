"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
exports.notFound = notFound;
function errorHandler(err, _req, res, _next) {
    const status = err.statusCode ?? 500;
    const message = err.message ?? "Internal server error.";
    res.status(status).json({
        error: err.code ?? "internal_server_error",
        message,
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
}
function notFound(_req, res) {
    res.status(404).json({ error: "not_found", message: "The requested resource was not found." });
}
//# sourceMappingURL=error.js.map