import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

const JWT_SECRET = process.env.JWT_SECRET ?? 'ecommerce-secret-change-in-production';
const JWT_EXPIRE = process.env.JWT_EXPIRE ?? '7d';

function signToken(id: string): string {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRE } as jwt.SignOptions);
}

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(errors.array().map((e) => e.msg).join(', '), 400);
    }
    const { name, email, password } = req.body as { name: string; email: string; password: string };
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new AppError('Email already registered', 400);
    const hashed = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { name, email, password: hashed } });
    const token = signToken(user.id);
    return res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function registerAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(errors.array().map((e) => e.msg).join(', '), 400);
    }

    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string
    };

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new AppError('Email already registered', 400);
    const hashed = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { name, email, password: hashed, role: 'admin' } });
    const token = signToken(user.id);
    return res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(errors.array().map((e) => e.msg).join(', '), 400);
    }
    const { email, password } = req.body as { email: string; password: string };
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new AppError('Invalid email or password', 401);
    }
    const token = signToken(user.id);
    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> {
  try {
    if (!req.user) throw new AppError('Not authorized', 401);
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { wishlists: { include: { product: true } }, addresses: true },
    });
    if (!user) throw new AppError('User not found', 404);
    return res.json({
      ...user,
      wishlist: user.wishlists.map((w) => w.product),
      wishlists: undefined,
      password: undefined,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> {
  try {
    if (!req.user) throw new AppError('Not authorized', 401);
    const { name, email } = req.body as { name?: string; email?: string };
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) throw new AppError('User not found', 404);
    let updatedName = user.name;
    let updatedEmail = user.email;
    if (name) updatedName = name;
    if (email) {
      const taken = await prisma.user.findFirst({
        where: { email, id: { not: user.id } },
      });
      if (taken) throw new AppError('Email already in use', 400);
      updatedEmail = email;
    }
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { name: updatedName, email: updatedEmail },
    });
    return res.json({ id: updated.id, name: updated.name, email: updated.email, role: updated.role });
  } catch (err) {
    next(err);
  }
}
