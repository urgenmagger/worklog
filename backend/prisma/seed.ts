import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const workTypes = [
    'Кладка перегородок',
    'Монтаж опалубки',
    'Армирование',
    'Бетонирование',
    'Отделочные работы',
  ];

  for (const name of workTypes) {
    await prisma.workType.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
