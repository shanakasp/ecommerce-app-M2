import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
import type { ReviewBody } from '../types/index.js';

export const getReviewsByProduct = async (
  req: Request<{ productId: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const reviews = await prisma.review.findMany({
      where: { productId: req.params.productId },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};

export const createReview = async (
  req: Request<{ productId: string }, object, ReviewBody>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    if (!req.user?.id) throw new AppError('Not authorized', 401);
    const userId = req.user.id as string;
    const userName = req.user.name ?? 'User';
    const { productId } = req.params;
    const { rating, comment } = req.body;
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new AppError('Product not found', 404);
    const existing = await prisma.review.findUnique({
      where: { userId_productId: { userId, productId } },
    });
    if (existing) throw new AppError('Already reviewed this product', 400);
    const review = await prisma.review.create({
      data: {
      productId,
      userId,
      name: userName,
      rating: Number(rating),
      comment,
      },
      include: { user: { select: { name: true } } },
    });
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
};
