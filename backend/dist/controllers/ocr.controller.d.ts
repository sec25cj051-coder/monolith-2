import { Request, Response } from "express";
export declare function runOcr(req: Request, res: Response): Promise<void>;
export declare function getOcrResult(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function correctOcr(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=ocr.controller.d.ts.map