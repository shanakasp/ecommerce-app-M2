import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
const JWT_SECRET = process.env.JWT_SECRET ?? 'ecommerce-secret-change-in-production';
export const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer') ? authHeader.split(' ')[1] : null;
    if (!token) {
        return res.status(401).json({ message: 'Not authorized' });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: { id: true, name: true, email: true, role: true },
        });
        if (!user)
            return res.status(401).json({ message: 'User not found' });
        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        next();
    }
    catch {
        return res.status(401).json({ message: 'Not authorized' });
    }
};
/** Must be used after protect. Returns 403 if user is not admin. */
export const admin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }
    next();
};
export const optionalAuth = async (req, _res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer') ? authHeader.split(' ')[1] : null;
    if (!token)
        return next();
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: { id: true, name: true, email: true, role: true },
        });
        if (user) {
            req.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            };
        }
    }
    catch {
        // ignore invalid token
    }
    next();
};
//# sourceMappingURL=auth.js.map