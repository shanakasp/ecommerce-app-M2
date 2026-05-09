import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
export const getShippingOptions = async (_req, res, next) => {
    try {
        const options = await prisma.shippingOption.findMany({ orderBy: { price: 'asc' } });
        res.json(options);
    }
    catch (err) {
        next(err);
    }
};
export const createShippingOption = async (req, res, next) => {
    try {
        const { name, price, minOrder, description, estimatedDays } = req.body;
        if (!name?.trim())
            throw new AppError('Name is required', 400);
        const option = await prisma.shippingOption.create({
            data: {
                name: name.trim(),
                price: typeof price === 'number' ? price : 0,
                minOrder: minOrder ?? undefined,
                description: description ?? '',
                estimatedDays: estimatedDays ?? '',
            },
        });
        res.status(201).json(option);
    }
    catch (err) {
        next(err);
    }
};
export const updateShippingOption = async (req, res, next) => {
    try {
        const option = await prisma.shippingOption.findUnique({ where: { id: req.params.id } });
        if (!option)
            throw new AppError('Shipping option not found', 404);
        const { name, price, minOrder, description, estimatedDays, active } = req.body;
        const updated = await prisma.shippingOption.update({
            where: { id: option.id },
            data: {
                ...(name !== undefined ? { name: name.trim() } : {}),
                ...(price !== undefined ? { price } : {}),
                ...(minOrder !== undefined ? { minOrder } : {}),
                ...(description !== undefined ? { description } : {}),
                ...(estimatedDays !== undefined ? { estimatedDays } : {}),
                ...(active !== undefined ? { active } : {}),
            },
        });
        res.json(updated);
    }
    catch (err) {
        next(err);
    }
};
export const deleteShippingOption = async (req, res, next) => {
    try {
        const option = await prisma.shippingOption.delete({ where: { id: req.params.id } }).catch(() => null);
        if (!option)
            throw new AppError('Shipping option not found', 404);
        res.json({ message: 'Shipping option deleted' });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=adminShippingController.js.map