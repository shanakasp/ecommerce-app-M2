import type { Request, Response, NextFunction } from 'express';
export declare const getStats: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getUsers: (req: Request<object, object, object, {
    page?: string;
    limit?: string;
    search?: string;
    role?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getAnalytics: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getSalesReport: (req: Request<object, object, object, {
    from?: string;
    to?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminController.d.ts.map