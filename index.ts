import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const deletedUser = await prisma.user.deleteMany();
  const newUser = await prisma.user.create({
    data: {
      name: "Ahmed",
      email: "ahmed@example.com",
      phone: "1234567890",
      password: "password",
      profile: {
        create: {
          bio: "I am a software engineer",
        },
      },
    },
    include: {
      profile: true,
    },
  });

  const users = await prisma.user.findMany({
    include: {
      profile: true,
    },
  });
  console.log(users);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
