import { prisma } from '../config/prisma.js';
export const getStats = async (_req, res, next) => {
    try {
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(startOfToday);
        startOfWeek.setDate(startOfWeek.getDate() - 7);
        const [usersCount, productsCount, ordersCount, recentOrders, revenueResult, ordersToday, ordersThisWeek, lowStockCount, ordersByStatus] = await Promise.all([
            prisma.user.count(),
            prisma.product.count(),
            prisma.order.count(),
            prisma.order.findMany({
                orderBy: { createdAt: 'desc' },
                take: 10,
                include: { user: { select: { name: true, email: true } } },
            }),
            prisma.order.aggregate({ where: { status: { not: 'cancelled' } }, _sum: { total: true } }),
            prisma.order.count({ where: { createdAt: { gte: startOfToday } } }),
            prisma.order.count({ where: { createdAt: { gte: startOfWeek } } }),
            prisma.product.count({ where: { inStock: false } }),
            prisma.order.groupBy({ by: ['status'], _count: { status: true } }),
        ]);
        const totalRevenue = revenueResult._sum.total ?? 0;
        const lowStockProducts = await prisma.product.findMany({
            where: { inStock: false },
            select: { id: true, name: true, slug: true },
            take: 5,
        });
        const statusMap = { pending: 0, paid: 0, shipped: 0, delivered: 0 };
        ordersByStatus.forEach((row) => {
            statusMap[row.status ?? 'pending'] = row._count.status;
        });
        res.json({
            usersCount,
            productsCount,
            ordersCount,
            recentOrders,
            totalRevenue,
            ordersToday,
            ordersThisWeek,
            lowStockCount,
            lowStockProducts,
            ordersByStatus: statusMap,
        });
    }
    catch (err) {
        next(err);
    }
};
export const getUsers = async (req, res, next) => {
    try {
        const page = Math.max(1, parseInt(req.query.page ?? '', 10) || 1);
        const limit = Math.min(100, parseInt(req.query.limit ?? '', 10) || 20);
        const filter = {};
        if (req.query.search) {
            filter.OR = [
                { name: { contains: req.query.search, mode: 'insensitive' } },
                { email: { contains: req.query.search, mode: 'insensitive' } },
            ];
        }
        if (req.query.role)
            filter.role = req.query.role;
        const [users, total] = await Promise.all([
            prisma.user.findMany({
                where: filter,
                select: { id: true, name: true, email: true, role: true, createdAt: true },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            prisma.user.count({ where: filter }),
        ]);
        res.json({ users, total, page, pages: Math.ceil(total / limit) });
    }
    catch (err) {
        next(err);
    }
};
export const getAnalytics = async (_req, res, next) => {
    try {
        const start = new Date();
        start.setMonth(start.getMonth() - 12);
        start.setDate(1);
        start.setHours(0, 0, 0, 0);
        const rows = await prisma.order.findMany({
            where: { createdAt: { gte: start } },
            select: { createdAt: true, total: true },
            orderBy: { createdAt: 'asc' },
        });
        const bucket = new Map();
        rows.forEach((o) => {
            const year = o.createdAt.getFullYear();
            const month = o.createdAt.getMonth() + 1;
            const key = `${year}-${month}`;
            const prev = bucket.get(key) ?? { year, month, revenue: 0, count: 0 };
            prev.revenue += o.total;
            prev.count += 1;
            bucket.set(key, prev);
        });
        const byMonth = Array.from(bucket.values()).map((r) => ({
            _id: { year: r.year, month: r.month },
            revenue: r.revenue,
            count: r.count,
        }));
        const totalRevenue = (await prisma.order.aggregate({ _sum: { total: true } }))._sum.total ?? 0;
        res.json({ byMonth, totalRevenue });
    }
    catch (err) {
        next(err);
    }
};
export const getSalesReport = async (req, res, next) => {
    try {
        const from = req.query.from ? new Date(req.query.from) : new Date(new Date().setMonth(new Date().getMonth() - 1));
        const to = req.query.to ? new Date(req.query.to) : new Date();
        const filter = { createdAt: { gte: from, lte: to } };
        const [orders, totalRevenue, orderCount] = await Promise.all([
            prisma.order.findMany({
                where: filter,
                orderBy: { createdAt: 'desc' },
                take: 100,
                include: { user: { select: { name: true, email: true } } },
            }),
            prisma.order.aggregate({ where: filter, _sum: { total: true } }),
            prisma.order.count({ where: filter }),
        ]);
        res.json({
            from: from.toISOString(),
            to: to.toISOString(),
            totalRevenue: totalRevenue._sum.total ?? 0,
            orderCount,
            orders,
        });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=adminController.js.map