import type { Request, Response, NextFunction } from 'express';
export declare const getCampaigns: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createCampaign: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateCampaign: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteCampaign: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminCampaignsController.d.ts.map