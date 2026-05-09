import type { Request, Response, NextFunction } from 'express';
export declare const getReturns: (req: Request<object, object, object, {
    page?: string;
    limit?: string;
    status?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createReturn: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateReturnStatus: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteReturn: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminReturnsController.d.ts.map