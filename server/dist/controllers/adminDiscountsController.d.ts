import type { Request, Response, NextFunction } from 'express';
export declare const getDiscounts: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createDiscount: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateDiscount: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteDiscount: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminDiscountsController.d.ts.map