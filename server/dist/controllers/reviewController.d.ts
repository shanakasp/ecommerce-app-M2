import type { Request, Response, NextFunction } from 'express';
import type { ReviewBody } from '../types/index.js';
export declare const getReviewsByProduct: (req: Request<{
    productId: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const createReview: (req: Request<{
    productId: string;
}, object, ReviewBody>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=reviewController.d.ts.map