import type { Request, Response, NextFunction } from 'express';
import type { PaginatedQuery } from '../types/index.js';
export declare const getProducts: (req: Request<object, object, object, PaginatedQuery>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getProductById: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getProductBySlug: (req: Request<{
    slug: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getRelatedProducts: (req: Request<{
    slug: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getFeaturedProducts: (req: Request<object, object, object, {
    limit?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createProduct: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateProduct: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteProduct: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=productController.d.ts.map