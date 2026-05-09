import { prisma } from '../config/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
export const addAddress = async (req, res, next) => {
    try {
        if (!req.user)
            throw new AppError('Not authorized', 401);
        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (!user)
            throw new AppError('User not found', 404);
        const payload = req.body;
        if (payload.isDefault) {
            await prisma.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } });
        }
        await prisma.address.create({
            data: {
                userId: user.id,
                label: payload.label ?? 'Home',
                fullName: payload.fullName,
                phone: payload.phone,
                address: payload.address,
                city: payload.city,
                state: payload.state,
                postalCode: payload.postalCode,
                country: payload.country,
                isDefault: Boolean(payload.isDefault),
            },
        });
        const addresses = await prisma.address.findMany({ where: { userId: user.id } });
        res.status(201).json(addresses);
    }
    catch (err) {
        next(err);
    }
};
export const updateAddress = async (req, res, next) => {
    try {
        if (!req.user)
            throw new AppError('Not authorized', 401);
        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (!user)
            throw new AppError('User not found', 404);
        const addr = await prisma.address.findFirst({
            where: { id: req.params.addressId, userId: user.id },
        });
        if (!addr)
            throw new AppError('Address not found', 404);
        if (req.body.isDefault) {
            await prisma.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } });
        }
        await prisma.address.update({
            where: { id: addr.id },
            data: {
                ...(req.body.label !== undefined ? { label: req.body.label } : {}),
                ...(req.body.fullName !== undefined ? { fullName: req.body.fullName } : {}),
                ...(req.body.phone !== undefined ? { phone: req.body.phone } : {}),
                ...(req.body.address !== undefined ? { address: req.body.address } : {}),
                ...(req.body.city !== undefined ? { city: req.body.city } : {}),
                ...(req.body.state !== undefined ? { state: req.body.state } : {}),
                ...(req.body.postalCode !== undefined ? { postalCode: req.body.postalCode } : {}),
                ...(req.body.country !== undefined ? { country: req.body.country } : {}),
                ...(req.body.isDefault !== undefined ? { isDefault: Boolean(req.body.isDefault) } : {}),
            },
        });
        const addresses = await prisma.address.findMany({ where: { userId: user.id } });
        res.json(addresses);
    }
    catch (err) {
        next(err);
    }
};
export const deleteAddress = async (req, res, next) => {
    try {
        if (!req.user)
            throw new AppError('Not authorized', 401);
        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (!user)
            throw new AppError('User not found', 404);
        await prisma.address.deleteMany({ where: { id: req.params.addressId, userId: user.id } });
        const addresses = await prisma.address.findMany({ where: { userId: user.id } });
        res.json(addresses);
    }
    catch (err) {
        next(err);
    }
};
export const getWishlist = async (req, res, next) => {
    try {
        if (!req.user)
            throw new AppError('Not authorized', 401);
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            include: { wishlists: { include: { product: true } } },
        });
        if (!user)
            throw new AppError('User not found', 404);
        res.json(user.wishlists.map((w) => w.product));
    }
    catch (err) {
        next(err);
    }
};
export const toggleWishlist = async (req, res, next) => {
    try {
        if (!req.user)
            throw new AppError('Not authorized', 401);
        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (!user)
            throw new AppError('User not found', 404);
        const id = req.params.productId;
        const existing = await prisma.wishlist.findUnique({
            where: { userId_productId: { userId: user.id, productId: id } },
        });
        if (existing) {
            await prisma.wishlist.delete({
                where: { userId_productId: { userId: user.id, productId: id } },
            });
        }
        else {
            await prisma.wishlist.create({
                data: { userId: user.id, productId: id },
            });
        }
        const items = await prisma.wishlist.findMany({
            where: { userId: user.id },
            include: { product: true },
        });
        res.json(items.map((w) => w.product));
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=userController.js.map