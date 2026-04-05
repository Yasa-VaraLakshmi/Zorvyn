const prisma = require('../prisma/client');

const buildFilters = ({ type, category, startDate, endDate, search }) => {
  const where = {};
  if (type) where.type = type;
  if (category) where.category = { contains: category, mode: 'insensitive' };
  if (startDate || endDate) {
    where.date = {};
    if (startDate) where.date.gte = new Date(startDate);
    if (endDate) where.date.lte = new Date(endDate);
  }
  if (search) {
    where.OR = [
      { notes: { contains: search, mode: 'insensitive' } },
      { category: { contains: search, mode: 'insensitive' } }
    ];
  }
  return where;
};

const createRecord = async (payload, userId) => {
  const amount = Number(payload.amount);
  if (Number.isNaN(amount)) {
    const err = new Error('Amount must be a number');
    err.status = 400;
    throw err;
  }
  return prisma.financialRecord.create({
    data: { ...payload, amount, date: new Date(payload.date), createdBy: userId }
  });
};

const updateRecord = async (id, payload) => {
  const data = { ...payload };
  if (payload.amount !== undefined) {
    const amount = Number(payload.amount);
    if (Number.isNaN(amount)) {
      const err = new Error('Amount must be a number');
      err.status = 400;
      throw err;
    }
    data.amount = amount;
  }
  if (payload.date) data.date = new Date(payload.date);
  return prisma.financialRecord.update({
    where: { id: Number(id) },
    data
  });
};

const deleteRecord = async (id) => {
  return prisma.financialRecord.delete({ where: { id: Number(id) } });
};

const listRecords = async (query) => {
  const {
    page = 1,
    limit = 10,
    type,
    category,
    startDate,
    endDate,
    search,
    sort = 'latest'
  } = query;
  const where = buildFilters({ type, category, startDate, endDate, search });
  const skip = (Number(page) - 1) * Number(limit);
  const orderBy =
    sort === 'oldest'
      ? { date: 'asc' }
      : sort === 'amount_high'
      ? { amount: 'desc' }
      : sort === 'amount_low'
      ? { amount: 'asc' }
      : { date: 'desc' };

  const [records, count, incomeAgg, expenseAgg] = await prisma.$transaction([
    prisma.financialRecord.findMany({
      where,
      skip,
      take: Number(limit),
      orderBy,
      include: { creator: { select: { id: true, name: true, email: true } } }
    }),
    prisma.financialRecord.count({ where }),
    prisma.financialRecord.aggregate({ where: { ...where, type: 'income' }, _sum: { amount: true } }),
    prisma.financialRecord.aggregate({ where: { ...where, type: 'expense' }, _sum: { amount: true } })
  ]);

  return {
    data: records,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total: count,
      pages: Math.ceil(count / limit)
    },
    summary: {
      filteredIncome: incomeAgg._sum.amount || 0,
      filteredExpense: expenseAgg._sum.amount || 0,
      count
    }
  };
};

module.exports = { createRecord, updateRecord, deleteRecord, listRecords };
