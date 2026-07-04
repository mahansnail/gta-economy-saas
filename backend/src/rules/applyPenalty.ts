import { prisma } from "../prisma";
import { sendBaleMessage } from "../services/baleService";

export async function applyPenalty(
  playerId: string,
  amount: number,
  reason: string
) {
  const player = await prisma.player.findUnique({
    where: { id: playerId },
  });

  if (!player) return;

  if (!player.gangId) {
    throw new Error(`Player ${playerId} is not assigned to a gang.`);
  }

  await prisma.player.update({
    where: { id: playerId },
    data: {
      lockedBalance: Math.max(0, player.lockedBalance - amount),
      totalPenalty: player.totalPenalty + amount,
    },
  });

  await prisma.transaction.create({
    data: {
      playerId,
      type: "PENALTY",
      amount,
      description: reason,
    },
  });

  await prisma.activity.create({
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

  await sendBaleMessage(
    player.id,
    `⚠️ You got a penalty: ${amount}`
  );

  console.log(`💥 PENALTY: ${playerId} - ${amount}`);
}