import dotenv from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

dotenv.config({ path: ".env.local" });
dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run the database connection check.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

try {
  const result = await prisma.$queryRaw<Array<{ result: number }>>`SELECT 1 AS result`;

  if (result[0]?.result !== 1) {
    throw new Error("The database connection check returned an unexpected result.");
  }

  console.log("Database connection check passed (SELECT 1).");
} finally {
  await prisma.$disconnect();
}