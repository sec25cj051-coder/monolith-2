import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  const status = err.statusCode ?? 500;
  const message = err.message ?? "Internal server error.";
  res.status(status).json({
    error: err.code ?? "internal_server_error",
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
}

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ error: "not_found", message: "The requested resource was not found." });
}
