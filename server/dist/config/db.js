import { prisma } from './prisma.js';
export const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log('PostgreSQL connected');
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('PostgreSQL connection error:', message);
        process.exit(1);
    }
};
//# sourceMappingURL=db.js.map