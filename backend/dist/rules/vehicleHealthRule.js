"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleOwnershipRule = vehicleOwnershipRule;
const prisma_1 = require("../prisma");
const applyPenalty_1 = require("./applyPenalty");
async function vehicleOwnershipRule(vehicleId) {
    const state = await prisma_1.prisma.vehicleState.findUnique({
        where: { vehicleId },
    });
    if (!state || !state.lastPlayerId)
        return;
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
        await (0, applyPenalty_1.applyPenalty)(state.lastPlayerId, penalty, reason);
    }
}
