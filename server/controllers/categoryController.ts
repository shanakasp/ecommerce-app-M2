import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export const getCategories = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
    res.json(categories);
  } catch (err) {
    next(err);
  }
};

const slugify = (s: string): string =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const body = req.body as Record<string, unknown> & { name: string; slug?: string; image?: string };
    if (!body.slug && body.name) body.slug = slugify(body.name);
    const category = await prisma.category.create({
      data: {
        name: String(body.name),
        slug: String(body.slug),
        image: body.image ? String(body.image) : '',
      },
    });
    res.status(201).json(category);
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const category = await prisma.category.findUnique({ where: { id: req.params.id } });
    if (!category) throw new AppError('Category not found', 404);
    const body = req.body as Record<string, unknown> & { name?: string; slug?: string; image?: string };
    if (body.name && !body.slug) body.slug = slugify(body.name);
    const updated = await prisma.category.update({
      where: { id: category.id },
      data: {
        ...(body.name !== undefined ? { name: String(body.name) } : {}),
        ...(body.slug !== undefined ? { slug: String(body.slug) } : {}),
        ...(body.image !== undefined ? { image: String(body.image) } : {}),
      },
    });
    return res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const category = await prisma.category.delete({ where: { id: req.params.id } }).catch(() => null);
    if (!category) throw new AppError('Category not found', 404);
    return res.json({ message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
};
