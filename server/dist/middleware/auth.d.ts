import type { Request, Response, NextFunction } from 'express';
export declare const protect: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
/** Must be used after protect. Returns 403 if user is not admin. */
export declare const admin: (req: Request, res: Response, next: NextFunction) => void | Response;
export declare const optionalAuth: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.d.ts.map