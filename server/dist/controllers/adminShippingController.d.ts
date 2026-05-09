import type { Request, Response, NextFunction } from 'express';
export declare const getShippingOptions: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createShippingOption: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateShippingOption: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteShippingOption: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminShippingController.d.ts.map