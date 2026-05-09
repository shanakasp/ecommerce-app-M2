import type { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
import type { PaginatedQuery } from '../types/index.js';

const PAGE_SIZE = 12;

const toOrderBy = (sort: string): Prisma.ProductOrderByWithRelationInput => {
  const desc = sort.startsWith('-');
  const key = desc ? sort.slice(1) : sort;
  if (key === 'price') return { price: desc ? 'desc' : 'asc' };
  if (key === 'name') return { name: desc ? 'desc' : 'asc' };
  return { createdAt: desc ? 'desc' : 'asc' };
};

export const getProducts = async (
  req: Request<object, object, object, PaginatedQuery>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const page = Math.max(1, parseInt(req.query.page ?? '', 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit ?? '', 10) || PAGE_SIZE));
    const sort = req.query.sort ?? '-createdAt';
    const { category, featured, search, inStock } = req.query;
    const filter: Prisma.ProductWhereInput = {};
    if (category) filter.categoryId = category;
    if (featured === 'true') filter.featured = true;
    if (inStock === 'true') filter.inStock = true;
    if (inStock === 'false') filter.inStock = false;
    if (search) {
      filter.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: filter,
        include: { category: true, brand: true },
        orderBy: toOrderBy(sort),
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where: filter }),
    ]);
    res.json({ products, total, page, pages: Math.ceil(total / limit), limit });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: { category: true, brand: true },
    });
    if (!product) throw new AppError('Product not found', 404);
    res.json(product);
  } catch (err) {
    next(err);
  }
};

export const getProductBySlug = async (
  req: Request<{ slug: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: { category: true, brand: true },
    });
    if (!product) throw new AppError('Product not found', 404);
    res.json(product);
  } catch (err) {
    next(err);
  }
};

export const getRelatedProducts = async (
  req: Request<{ slug: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      select: { id: true, categoryId: true },
    });
    if (!product) throw new AppError('Product not found', 404);
    const related = await prisma.product.findMany({
      where: {
        id: { not: product.id },
        ...(product.categoryId ? { categoryId: product.categoryId } : {}),
      },
      include: { category: true, brand: true },
      take: 6,
    });
    res.json(related);
  } catch (err) {
    next(err);
  }
};

export const getFeaturedProducts = async (
  req: Request<object, object, object, { limit?: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const limit = Math.min(20, parseInt(req.query.limit ?? '', 10) || 8);
    const products = await prisma.product.findMany({
      where: { featured: true },
      include: { category: true, brand: true },
      take: limit,
    });
    res.json(products);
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

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const body = req.body as Record<string, unknown> & { name: string; slug?: string };
    if (!body.slug && body.name) body.slug = slugify(body.name);
    const product = await prisma.product.create({
      data: {
        name: String(body.name),
        slug: String(body.slug),
        description: String(body.description ?? ''),
        price: Number(body.price ?? 0),
        compareAtPrice: body.compareAtPrice !== undefined ? Number(body.compareAtPrice) : undefined,
        image: body.image ? String(body.image) : '',
        images: Array.isArray(body.images) ? body.images.map((i) => String(i)) : [],
        categoryId: body.category ? String(body.category) : undefined,
        brandId: body.brand ? String(body.brand) : undefined,
        inStock: body.inStock !== undefined ? Boolean(body.inStock) : true,
        featured: body.featured !== undefined ? Boolean(body.featured) : false,
      },
      include: { category: true, brand: true },
    });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const product = await prisma.product.findUnique({ where: { id: req.params.id } });
    if (!product) throw new AppError('Product not found', 404);
    const body = req.body as Record<string, unknown> & { name?: string; slug?: string };
    if (body.name && !body.slug) body.slug = slugify(body.name);
    const updated = await prisma.product.update({
      where: { id: product.id },
      data: {
        ...(body.name !== undefined ? { name: String(body.name) } : {}),
        ...(body.slug !== undefined ? { slug: String(body.slug) } : {}),
        ...(body.description !== undefined ? { description: String(body.description) } : {}),
        ...(body.price !== undefined ? { price: Number(body.price) } : {}),
        ...(body.compareAtPrice !== undefined
          ? { compareAtPrice: body.compareAtPrice === null ? null : Number(body.compareAtPrice) }
          : {}),
        ...(body.image !== undefined ? { image: String(body.image) } : {}),
        ...(body.images !== undefined
          ? { images: Array.isArray(body.images) ? body.images.map((i) => String(i)) : [] }
          : {}),
        ...(body.category !== undefined ? { categoryId: body.category ? String(body.category) : null } : {}),
        ...(body.brand !== undefined ? { brandId: body.brand ? String(body.brand) : null } : {}),
        ...(body.inStock !== undefined ? { inStock: Boolean(body.inStock) } : {}),
        ...(body.featured !== undefined ? { featured: Boolean(body.featured) } : {}),
      },
      include: { category: true, brand: true },
    });
    return res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const product = await prisma.product.delete({ where: { id: req.params.id } }).catch(() => null);
    if (!product) throw new AppError('Product not found', 404);
    return res.json({ message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};
