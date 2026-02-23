import 'dotenv/config'
import { PrismaClient } from '../generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

// Create the adapter (the bridge to pg driver)
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})

// Create Prisma client and give it the adapter
export const prisma = new PrismaClient({ adapter })