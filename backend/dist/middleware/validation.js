"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.query = exports.param = exports.body = void 0;
exports.validate = validate;
const express_validator_1 = require("express-validator");
Object.defineProperty(exports, "body", { enumerable: true, get: function () { return express_validator_1.body; } });
Object.defineProperty(exports, "param", { enumerable: true, get: function () { return express_validator_1.param; } });
Object.defineProperty(exports, "query", { enumerable: true, get: function () { return express_validator_1.query; } });
function validate(req, _res, next) {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        return res400(req, res, next, errors.array());
    }
    next();
}
function res400(_req, res, _next, errors) {
    res.status(400).json({
        error: "validation_error",
        message: "One or more fields are invalid.",
        fields: errors.map((e) => ({ field: e.path, message: e.msg })),
    });
}
//# sourceMappingURL=validation.js.map