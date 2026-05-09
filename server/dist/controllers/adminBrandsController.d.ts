import type { Request, Response, NextFunction } from 'express';
export declare const getBrands: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createBrand: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateBrand: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteBrand: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminBrandsController.d.ts.map