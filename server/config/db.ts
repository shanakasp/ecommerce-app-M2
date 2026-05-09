import { prisma } from './prisma.js';

export const connectDB = async (): Promise<void> => {
  try {
    await prisma.$connect();
    console.log('PostgreSQL connected');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('PostgreSQL connection error:', message);
    process.exit(1);
  }
};
