import type { Request, Response, NextFunction } from 'express';
export declare const addAddress: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateAddress: (req: Request<{
    addressId: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const deleteAddress: (req: Request<{
    addressId: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getWishlist: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const toggleWishlist: (req: Request<{
    productId: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=userController.d.ts.map