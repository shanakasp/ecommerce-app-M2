import type { Request, Response, NextFunction } from 'express';
import { ReturnStatus } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export const getReturns = async (
  req: Request<object, object, object, { page?: string; limit?: string; status?: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const page = Math.max(1, parseInt(req.query.page ?? '', 10) || 1);
    const limit = Math.min(50, parseInt(req.query.limit ?? '', 10) || 20);
    const filter: Record<string, unknown> = {};
    if (req.query.status) filter.status = req.query.status as ReturnStatus;
    const [returns, total] = await Promise.all([
      prisma.return.findMany({
        where: filter,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: { orderRef: true, items: true },
      }),
      prisma.return.count({ where: filter }),
    ]);
    res.json({ returns, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

export const createReturn = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const { orderId, items, notes } = req.body as {
      orderId: string;
      items: Array<{ productName: string; quantity: number; reason: string }>;
      notes?: string;
    };
    if (!orderId?.trim()) throw new AppError('Order ID is required', 400);
    const order = await prisma.order.findUnique({ where: { orderId: orderId.trim() } });
    if (!order) throw new AppError('Order not found', 404);
    if (!items?.length) throw new AppError('At least one item is required', 400);
    const returnDoc = await prisma.return.create({
      data: {
        orderId: order.orderId,
        orderRefId: order.id,
        notes,
        items: {
          create: items.map((i) => ({
            productName: i.productName,
            quantity: i.quantity,
            reason: i.reason || 'Not specified',
          })),
        },
      },
      include: { items: true, orderRef: true },
    });
    res.status(201).json(returnDoc);
  } catch (err) {
    next(err);
  }
};

export const updateReturnStatus = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const returnDoc = await prisma.return.findUnique({ where: { id: req.params.id } });
    if (!returnDoc) throw new AppError('Return not found', 404);
    const { status } = req.body as { status: string };
    const allowed = ['requested', 'approved', 'refunded', 'rejected'];
    if (!status || !allowed.includes(status)) throw new AppError('Invalid status', 400);
    const updated = await prisma.return.update({
      where: { id: returnDoc.id },
      data: { status: status as ReturnStatus },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteReturn = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const returnDoc = await prisma.return.delete({ where: { id: req.params.id } }).catch(() => null);
    if (!returnDoc) throw new AppError('Return not found', 404);
    res.json({ message: 'Return deleted' });
  } catch (err) {
    next(err);
  }
};
