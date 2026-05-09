import type { Request, Response, NextFunction } from 'express';
export declare const getReviews: (req: Request<object, object, object, {
    page?: string;
    limit?: string;
    productId?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteReview: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=adminReviewsController.d.ts.map