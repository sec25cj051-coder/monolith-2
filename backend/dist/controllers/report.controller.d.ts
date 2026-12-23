import { Request, Response } from "express";
export declare function listReports(req: Request, res: Response): Promise<void>;
export declare function getReport(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function createReport(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=report.controller.d.ts.map