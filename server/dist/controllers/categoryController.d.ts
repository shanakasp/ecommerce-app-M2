import type { Request, Response, NextFunction } from 'express';
export declare const getCategories: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createCategory: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateCategory: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteCategory: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=categoryController.d.ts.map