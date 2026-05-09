import type { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma.js';

const getOrCreate = async () => {
  let doc = await prisma.settings.findFirst();
  if (!doc) {
    doc = await prisma.settings.create({ data: {} });
  }
  return doc;
};

export const getSettings = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const settings = await getOrCreate();
    res.json(settings);
  } catch (err) {
    next(err);
  }
};

export const updateSettings = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const { storeName, supportEmail, currency, notifyOnOrder, notifyOnNewUser } = req.body as {
      storeName?: string;
      supportEmail?: string;
      currency?: string;
      notifyOnOrder?: boolean;
      notifyOnNewUser?: boolean;
    };
    const settings = await getOrCreate();
    const updated = await prisma.settings.update({
      where: { id: settings.id },
      data: {
        ...(storeName !== undefined ? { storeName } : {}),
        ...(supportEmail !== undefined ? { supportEmail } : {}),
        ...(currency !== undefined ? { currency } : {}),
        ...(notifyOnOrder !== undefined ? { notifyOnOrder } : {}),
        ...(notifyOnNewUser !== undefined ? { notifyOnNewUser } : {}),
      },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};
