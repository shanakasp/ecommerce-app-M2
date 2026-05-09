import type { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const errorHandler = (
  err: AppError | Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(err.stack);
  const status = err instanceof AppError ? err.statusCode : 500;
  res.status(status).json({
    message: err.message ?? 'Server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
