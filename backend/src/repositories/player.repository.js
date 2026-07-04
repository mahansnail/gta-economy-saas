const prisma = require("../lib/prisma");

async function create(data) {
  return prisma.player.create({
    data,
  });
}

async function findAll() {
  return prisma.player.findMany({
    include: {
      gang: true,
      rank: true,
    },
  });
}

async function findBySteamHex(steamHex) {
  return prisma.player.findUnique({
    where: {
      steamHex,
    },
    include: {
      gang: true,
      rank: true,
    },
  });
}

async function update(id, data) {
  return prisma.player.update({
    where: {
      id,
    },
    data,
  });
}

module.exports = {
  create,
  findAll,
  findBySteamHex,
  update,
};