import type { Request, Response, NextFunction } from 'express';
import { CampaignType } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';

export const getCampaigns = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const campaigns = await prisma.campaign.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(campaigns);
  } catch (err) {
    next(err);
  }
};

export const createCampaign = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const body = req.body as { name?: string; type?: string; content?: string; startDate?: string; endDate?: string; active?: boolean };
    if (!body.name?.trim()) throw new AppError('Name is required', 400);
    const campaign = await prisma.campaign.create({
      data: {
      name: body.name.trim(),
      type: body.type === 'email' ? 'email' : 'banner',
      content: body.content ?? '',
      startDate: body.startDate ? new Date(body.startDate) : undefined,
      endDate: body.endDate ? new Date(body.endDate) : undefined,
      active: body.active ?? true,
      },
    });
    res.status(201).json(campaign);
  } catch (err) {
    next(err);
  }
};

export const updateCampaign = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const campaign = await prisma.campaign.findUnique({ where: { id: req.params.id } });
    if (!campaign) throw new AppError('Campaign not found', 404);
    const body = req.body as { name?: string; type?: string; content?: string; startDate?: string; endDate?: string; active?: boolean };
    const updated = await prisma.campaign.update({
      where: { id: campaign.id },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.type !== undefined ? { type: body.type as CampaignType } : {}),
        ...(body.content !== undefined ? { content: body.content } : {}),
        ...(body.startDate !== undefined ? { startDate: body.startDate ? new Date(body.startDate) : null } : {}),
        ...(body.endDate !== undefined ? { endDate: body.endDate ? new Date(body.endDate) : null } : {}),
        ...(body.active !== undefined ? { active: body.active } : {}),
      },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteCampaign = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const campaign = await prisma.campaign.delete({ where: { id: req.params.id } }).catch(() => null);
    if (!campaign) throw new AppError('Campaign not found', 404);
    res.json({ message: 'Campaign deleted' });
  } catch (err) {
    next(err);
  }
};
