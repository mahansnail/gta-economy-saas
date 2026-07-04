"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyPenalty = applyPenalty;
const prisma_1 = require("../prisma");
const baleService_1 = require("../services/baleService");
async function applyPenalty(playerId, amount, reason) {
    const player = await prisma_1.prisma.player.findUnique({
        where: { id: playerId },
    });
    if (!player)
        return;
    if (!player.gangId) {
        throw new Error(`Player ${playerId} is not assigned to a gang.`);
    }
    await prisma_1.prisma.player.update({
        where: { id: playerId },
        data: {
            lockedBalance: Math.max(0, player.lockedBalance - amount),
            totalPenalty: player.totalPenalty + amount,
        },
    });
    await prisma_1.prisma.transaction.create({
        data: {
            playerId,
            type: "PENALTY",
            amount,
            description: reason,
        },
    });
    await prisma_1.prisma.activity.create({
        data: {
            player: {
                connect: {
                    id: player.id,
                },
            },
            gang: {
                connect: {
                    id: player.gangId,
                },
            },
            type: "FINE_ISSUED",
            amount,
            description: reason,
        },
    });
    await (0, baleService_1.sendBaleMessage)(player.id, `⚠️ You got a penalty: ${amount}`);
    console.log(`💥 PENALTY: ${playerId} - ${amount}`);
}
