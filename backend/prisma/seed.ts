import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const workTypes = [
    { name: 'Кладка перегородок', unit: 'м²' },
    { name: 'Монтаж опалубки', unit: 'м²' },
    { name: 'Армирование', unit: 'т' },
    { name: 'Бетонирование', unit: 'м³' },
    { name: 'Отделочные работы', unit: 'м²' },
  ];

  for (const wt of workTypes) {
    await prisma.workType.upsert({
      where: { name: wt.name },
      update: {},
      create: { name: wt.name, unit: wt.unit },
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
