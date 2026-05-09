import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

export const getBrands = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const brands = await prisma.brand.findMany({ orderBy: { name: 'asc' } });
    res.json(brands);
  } catch (err) {
    next(err);
  }
};

export const createBrand = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const { name, description } = req.body as { name: string; description?: string };
    if (!name?.trim()) throw new AppError('Name is required', 400);
    const slug = slugify(name);
    const existing = await prisma.brand.findUnique({ where: { slug } });
    if (existing) throw new AppError('Brand with this name already exists', 400);
    const brand = await prisma.brand.create({
      data: { name: name.trim(), slug, description: description ?? '' },
    });
    res.status(201).json(brand);
  } catch (err) {
    next(err);
  }
};

export const updateBrand = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const brand = await prisma.brand.findUnique({ where: { id: req.params.id } });
    if (!brand) throw new AppError('Brand not found', 404);
    const { name, description } = req.body as { name?: string; description?: string };
    const updated = await prisma.brand.update({
      where: { id: brand.id },
      data: {
        ...(name !== undefined ? { name: name.trim(), slug: slugify(name) } : {}),
        ...(description !== undefined ? { description } : {}),
      },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteBrand = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const brand = await prisma.brand.delete({ where: { id: req.params.id } }).catch(() => null);
    if (!brand) throw new AppError('Brand not found', 404);
    res.json({ message: 'Brand deleted' });
  } catch (err) {
    next(err);
  }
};
