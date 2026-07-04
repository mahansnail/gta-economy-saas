import { prisma } from "../prisma";
import { applyPenalty } from "./applyPenalty";

export async function vehicleOwnershipRule(vehicleId: string) {
  const state = await prisma.vehicleState.findUnique({
    where: { vehicleId },
  });

  if (!state || !state.lastPlayerId) return;

  let penalty = 0;
  let reason = "";

  // 🚗 damage check
  if (state.lastHealth < 70) {
    penalty += (100 - state.lastHealth) * 2000;
    reason = "Vehicle damage on return";
  }

  // 🚨 impound check
  if (state.isImpounded) {
    penalty += 100000;
    reason = "Vehicle impounded";
  }

  if (penalty > 0) {
    await applyPenalty(state.lastPlayerId, penalty, reason);
  }
}