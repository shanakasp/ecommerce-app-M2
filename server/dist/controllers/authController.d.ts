import type { Request, Response, NextFunction } from 'express';
export declare function register(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
export declare function registerAdmin(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
export declare function login(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
export declare function getMe(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
export declare function updateProfile(req: Request, res: Response, next: NextFunction): Promise<void | Response>;
//# sourceMappingURL=authController.d.ts.map