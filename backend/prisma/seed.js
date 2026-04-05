require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Password123!', 10);
  const usersData = [
    { name: 'Alice Admin', email: 'admin@demo.com', role: 'admin', password, status: 'active' },
    { name: 'Andy Analyst', email: 'analyst@demo.com', role: 'analyst', password, status: 'active' },
    { name: 'Vera Viewer', email: 'viewer@demo.com', role: 'viewer', password, status: 'active' }
  ];

  for (const u of usersData) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: u
    });
  }

  const admin = await prisma.user.findUnique({ where: { email: 'admin@demo.com' } });
  const now = new Date();
  const sample = [
    { amount: 12000, type: 'income', category: 'Salary', date: now, notes: 'Monthly salary' },
    { amount: 3000, type: 'expense', category: 'Rent', date: now, notes: 'Apartment rent' },
    { amount: 800, type: 'expense', category: 'Utilities', date: now, notes: 'Electricity + water' },
    { amount: 1500, type: 'income', category: 'Freelance', date: now, notes: 'Side project' },
    { amount: 400, type: 'expense', category: 'Food', date: now, notes: 'Groceries' }
  ];

  for (const record of sample) {
    await prisma.financialRecord.upsert({
      where: { id: sample.indexOf(record) + 1 },
      create: { ...record, createdBy: admin.id },
      update: {}
    });
  }
  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
