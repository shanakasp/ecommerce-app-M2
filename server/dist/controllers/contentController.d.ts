import type { Request, Response, NextFunction } from 'express';
export declare const getBySlug: (req: Request<{
    slug: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getAll: (_req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createContent: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateContent: (req: Request<{
    slug: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteContent: (req: Request<{
    slug: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=contentController.d.ts.map