import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const userData: Prisma.ClientCreateInput[] = [
  {
    name: "Alice",
    email: "alice@prisma.io",
  },
  {
    name: "Bob",
    email: "bob@prisma.io",
  },
  {
    name: "July",
    email: "july@prisma.io",
  },
  {
    name: "Wally",
    email: "wally@prisma.io",
  },
];

export async function main() {
  for (const u of userData) {
    await prisma.client.create({ data: u });
  }
}

main();
