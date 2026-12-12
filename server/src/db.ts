import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { createLocalPrismaClient } from './localDb';

dotenv.config();

const dbUrl = process.env.DATABASE_URL?.trim() || '';
const hasRealDatabaseUrl =
  dbUrl.length > 0 &&
  !dbUrl.includes('USER:PASSWORD@HOST');

const globalForPrisma = global as unknown as { prisma: any };

function initClient() {
  if (!hasRealDatabaseUrl) {
    console.log('[DB] Using local JSON database (server/.local-db.json). Set a real DATABASE_URL in server/.env to use PostgreSQL.');
    return createLocalPrismaClient();
  }
  return new PrismaClient();
}

export const prisma = globalForPrisma.prisma || initClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
