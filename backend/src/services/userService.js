const prisma = require('../prisma/client');

const listUsers = async () => {
  return prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, status: true, createdAt: true }
  });
};

const updateRole = async (id, role) => {
  return prisma.user.update({
    where: { id: Number(id) },
    data: { role },
    select: { id: true, name: true, email: true, role: true, status: true }
  });
};

const updateStatus = async (id, status) => {
  return prisma.user.update({
    where: { id: Number(id) },
    data: { status },
    select: { id: true, name: true, email: true, role: true, status: true }
  });
};

module.exports = { listUsers, updateRole, updateStatus };
