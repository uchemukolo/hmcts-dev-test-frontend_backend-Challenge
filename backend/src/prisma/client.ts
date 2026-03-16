import { PrismaClient } from '@prisma/client';

/**
 * Prisma Client instance for database operations
 * This singleton instance is used throughout the application
 * to interact with the PostgreSQL database
 */
const prisma = new PrismaClient();

export default prisma;
