import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
export const getDiscounts = async (_req, res, next) => {
    try {
        const discounts = await prisma.discount.findMany({ orderBy: { createdAt: 'desc' } });
        res.json(discounts);
    }
    catch (err) {
        next(err);
    }
};
export const createDiscount = async (req, res, next) => {
    try {
        const { code, type, value, minOrder, expiresAt, usageLimit } = req.body;
        if (!code?.trim())
            throw new AppError('Code is required', 400);
        if (!type || !['percentage', 'fixed'].includes(type))
            throw new AppError('Invalid type', 400);
        if (typeof value !== 'number' || value <= 0)
            throw new AppError('Value must be positive', 400);
        if (type === 'percentage' && value > 100)
            throw new AppError('Percentage cannot exceed 100', 400);
        const existing = await prisma.discount.findUnique({ where: { code: code.trim().toUpperCase() } });
        if (existing)
            throw new AppError('Discount code already exists', 400);
        const discount = await prisma.discount.create({
            data: {
                code: code.trim().toUpperCase(),
                type: type,
                value,
                minOrder: minOrder ?? undefined,
                expiresAt: expiresAt ? new Date(expiresAt) : undefined,
                usageLimit: usageLimit ?? undefined,
            },
        });
        res.status(201).json(discount);
    }
    catch (err) {
        next(err);
    }
};
export const updateDiscount = async (req, res, next) => {
    try {
        const discount = await prisma.discount.findUnique({ where: { id: req.params.id } });
        if (!discount)
            throw new AppError('Discount not found', 404);
        const { active, expiresAt, usageLimit } = req.body;
        const updated = await prisma.discount.update({
            where: { id: discount.id },
            data: {
                ...(active !== undefined ? { active } : {}),
                ...(expiresAt !== undefined ? { expiresAt: expiresAt ? new Date(expiresAt) : null } : {}),
                ...(usageLimit !== undefined ? { usageLimit } : {}),
            },
        });
        res.json(updated);
    }
    catch (err) {
        next(err);
    }
};
export const deleteDiscount = async (req, res, next) => {
    try {
        const discount = await prisma.discount.delete({ where: { id: req.params.id } }).catch(() => null);
        if (!discount)
            throw new AppError('Discount not found', 404);
        res.json({ message: 'Discount deleted' });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=adminDiscountsController.js.map