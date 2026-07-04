const prisma = require("../lib/prisma");

async function create(data) {
  return prisma.activity.create({
    data,
    include: {
      player: true,
      gang: true,
    },
  });
}

module.exports = {
  create,
};