import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export const getReviews = async (
  req: Request<object, object, object, { page?: string; limit?: string; productId?: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const page = Math.max(1, parseInt(req.query.page ?? '', 10) || 1);
    const limit = Math.min(100, parseInt(req.query.limit ?? '', 10) || 20);
    const filter: Record<string, unknown> = {};
    if (req.query.productId) filter.productId = req.query.productId;
    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where: filter,
        include: {
          product: { select: { name: true, slug: true } },
          user: { select: { name: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.review.count({ where: filter }),
    ]);
    res.json({ reviews, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

export const deleteReview = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const review = await prisma.review.delete({ where: { id: req.params.id } }).catch(() => null);
    if (!review) throw new AppError('Review not found', 404);
    res.json({ message: 'Review deleted' });
  } catch (err) {
    next(err);
  }
};
