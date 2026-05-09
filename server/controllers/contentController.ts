import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export const getBySlug = async (
  req: Request<{ slug: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const content = await prisma.content.findUnique({ where: { slug: req.params.slug } });
    if (!content) throw new AppError('Page not found', 404);
    res.json(content);
  } catch (err) {
    next(err);
  }
};

export const getAll = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const list = await prisma.content.findMany({
      select: { slug: true, title: true },
      orderBy: { title: 'asc' },
    });
    res.json(list);
  } catch (err) {
    next(err);
  }
};

export const createContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const body = req.body as {
      slug: string;
      title: string;
      body: string;
      metaDescription?: string;
    };
    const content = await prisma.content.create({
      data: {
        slug: body.slug,
        title: body.title,
        body: body.body,
        metaDescription: body.metaDescription,
      },
    });
    res.status(201).json(content);
  } catch (err) {
    next(err);
  }
};

export const updateContent = async (
  req: Request<{ slug: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const existing = await prisma.content.findUnique({ where: { slug: req.params.slug } });
    if (!existing) throw new AppError('Content not found', 404);
    const body = req.body as {
      slug?: string;
      title?: string;
      body?: string;
      metaDescription?: string;
    };
    const content = await prisma.content.update({
      where: { slug: req.params.slug },
      data: {
        ...(body.slug !== undefined ? { slug: body.slug } : {}),
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.body !== undefined ? { body: body.body } : {}),
        ...(body.metaDescription !== undefined ? { metaDescription: body.metaDescription } : {}),
      },
    });
    if (!content) throw new AppError('Content not found', 404);
    res.json(content);
  } catch (err) {
    next(err);
  }
};

export const deleteContent = async (
  req: Request<{ slug: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const content = await prisma.content.delete({ where: { slug: req.params.slug } }).catch(() => null);
    if (!content) throw new AppError('Content not found', 404);
    res.json({ message: 'Content deleted' });
  } catch (err) {
    next(err);
  }
};
