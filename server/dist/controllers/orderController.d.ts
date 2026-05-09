import type { Request, Response, NextFunction } from 'express';
import type { CreateOrderBody } from '../types/index.js';
export declare const createOrder: (req: Request<object, object, CreateOrderBody>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getOrderById: (req: Request<{
    orderId: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getMyOrders: (req: Request<object, object, object, {
    page?: string;
    limit?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const getAllOrders: (req: Request<object, object, object, {
    page?: string;
    limit?: string;
    status?: string;
    orderId?: string;
    from?: string;
    to?: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
export declare const updateOrderStatus: (req: Request<{
    orderId: string;
}>, res: Response, next: NextFunction) => Promise<void | Response>;
//# sourceMappingURL=orderController.d.ts.map