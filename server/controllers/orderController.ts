import type { Request, Response, NextFunction } from 'express';
import { randomBytes } from 'crypto';
import type { OrderStatus } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
import type { CreateOrderBody } from '../types/index.js';

const generateOrderId = (): string =>
  'ORD-' + randomBytes(4).toString('hex').toUpperCase();

export const createOrder = async (
  req: Request<object, object, CreateOrderBody>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const { items, subtotal, shipping, tax, shippingAddress } = req.body;
    const total = (subtotal ?? 0) + (shipping ?? 0) + (tax ?? 0);
    const productIds = items.map((it) => String(it.product).trim()).filter(Boolean);
    if (productIds.length !== items.length) {
      throw new AppError('Each order line must include a valid product id.', 400);
    }
    const found = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true },
    });
    const foundSet = new Set(found.map((p) => p.id));
    const missing = productIds.filter((id) => !foundSet.has(id));
    if (missing.length > 0) {
      throw new AppError(
        'One or more products are no longer available. Clear your cart, refresh the shop, and add items again.',
        400
      );
    }
    const order = await prisma.order.create({
      data: {
        orderId: generateOrderId(),
        userId: req.user?.id,
        subtotal,
        shipping: shipping ?? 0,
        tax: tax ?? 0,
        total,
        shippingFullName: shippingAddress.fullName,
        shippingEmail: shippingAddress.email,
        shippingAddress: shippingAddress.address,
        shippingCity: shippingAddress.city,
        shippingPostalCode: shippingAddress.postalCode,
        shippingCountry: shippingAddress.country,
        items: {
          create: items.map((it) => ({
            productId: String(it.product),
            name: it.name,
            price: it.price,
            quantity: it.quantity,
            image: it.image,
          })),
        },
      },
      include: { items: true },
    });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (
  req: Request<{ orderId: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const order = await prisma.order.findUnique({
      where: { orderId: req.params.orderId },
      include: { items: { include: { product: true } }, user: true },
    });
    if (!order) throw new AppError('Order not found', 404);
    const isAdmin = req.user?.role === 'admin';
    if (
      !isAdmin &&
      order.userId &&
      req.user &&
      order.userId !== req.user.id
    ) {
      throw new AppError('Not authorized to view this order', 403);
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

export const getMyOrders = async (
  req: Request<object, object, object, { page?: string; limit?: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    if (!req.user) throw new AppError('Not authorized', 401);
    const page = Math.max(1, parseInt(req.query.page ?? '', 10) || 1);
    const limit = Math.min(50, parseInt(req.query.limit ?? '', 10) || 10);
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.order.count({ where: { userId: req.user.id } }),
    ]);
    res.json({ orders, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

export const getAllOrders = async (
  req: Request<object, object, object, { page?: string; limit?: string; status?: string; orderId?: string; from?: string; to?: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const page = Math.max(1, parseInt(req.query.page ?? '', 10) || 1);
    const limit = Math.min(100, parseInt(req.query.limit ?? '', 10) || 20);
    const filter: Record<string, unknown> = {};
    if (req.query.status) filter.status = req.query.status as OrderStatus;
    if (req.query.orderId) filter.orderId = { contains: req.query.orderId, mode: 'insensitive' as const };
    if (req.query.from || req.query.to) {
      filter.createdAt = {
        ...(req.query.from ? { gte: new Date(req.query.from) } : {}),
        ...(req.query.to ? { lte: new Date(req.query.to) } : {}),
      };
    }
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: filter,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.order.count({ where: filter }),
    ]);
    res.json({ orders, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (
  req: Request<{ orderId: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const order = await prisma.order.findUnique({ where: { orderId: req.params.orderId } });
    if (!order) throw new AppError('Order not found', 404);
    const status = (req.body as { status?: string }).status;
    const allowed = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];
    if (!status || !allowed.includes(status)) throw new AppError('Invalid status', 400);
    const updated = await prisma.order.update({
      where: { id: order.id },
      data: { status: status as OrderStatus },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};
