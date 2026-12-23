import { Request, Response, NextFunction } from "express";
import { body, param, query, validationResult } from "express-validator";

export function validate(req: Request, _res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res400(req, res, next, errors.array());
  }
  next();
}

function res400(_req: Request, res: Response, _next: NextFunction, errors: any[]) {
  res.status(400).json({
    error: "validation_error",
    message: "One or more fields are invalid.",
    fields: errors.map((e) => ({ field: e.path, message: e.msg })),
  });
}

export { body, param, query };
