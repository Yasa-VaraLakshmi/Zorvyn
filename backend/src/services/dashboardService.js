const prisma = require('../prisma/client');

const dashboardSummary = async () => {
  const [incomeSum, expenseSum, categoryAgg, monthlyAgg, latest] = await prisma.$transaction([
    prisma.financialRecord.aggregate({ where: { type: 'income' }, _sum: { amount: true } }),
    prisma.financialRecord.aggregate({ where: { type: 'expense' }, _sum: { amount: true } }),
    prisma.financialRecord.groupBy({
      by: ['category', 'type'],
      _sum: { amount: true }
    }),
    prisma.financialRecord.groupBy({
      by: ['type'],
      _sum: { amount: true }
    }),
    prisma.financialRecord.findMany({
      orderBy: { date: 'desc' },
      take: 5,
      include: { creator: { select: { id: true, name: true } } }
    })
  ]);

  // Build monthly totals aggregated by year-month
  const monthly = await prisma.financialRecord.groupBy({
    by: ['type', 'date'],
    _sum: { amount: true }
  });

  const monthlyTotals = {};
  monthly.forEach((item) => {
    const key = `${item.date.getFullYear()}-${item.date.getMonth() + 1}`;
    if (!monthlyTotals[key]) monthlyTotals[key] = { income: 0, expense: 0 };
    monthlyTotals[key][item.type] += item._sum.amount || 0;
  });

  return {
    totalIncome: incomeSum._sum.amount || 0,
    totalExpense: expenseSum._sum.amount || 0,
    netBalance: (incomeSum._sum.amount || 0) - (expenseSum._sum.amount || 0),
    categoryTotals: categoryAgg.map((c) => ({
      category: c.category,
      type: c.type,
      amount: c._sum.amount || 0
    })),
    monthlyTotals: Object.entries(monthlyTotals).map(([month, values]) => ({
      month,
      ...values
    })),
    lastTransactions: latest
  };
};

module.exports = { dashboardSummary };
