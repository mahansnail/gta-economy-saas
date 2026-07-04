"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upsertPlayer = upsertPlayer;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function upsertPlayer(req, res) {
    const { id, name, steamHex } = req.body;
    const player = await prisma.player.upsert({
        where: { id },
        update: { name },
        create: {
            id,
            name,
            steamHex,
        },
    });
    res.json(player);
}
