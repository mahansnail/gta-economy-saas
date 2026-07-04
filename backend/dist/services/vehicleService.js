"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.returnVehicle = returnVehicle;
const prisma_1 = require("../prisma");
const eventBus_1 = require("../events/eventBus");
async function returnVehicle(playerId, vehicleId, health, engine) {
    await prisma_1.prisma.vehicleState.upsert({
        where: {
            vehicleId,
        },
        update: {
            lastPlayerId: playerId,
            lastHealth: health,
            lastEngine: engine,
            isTaken: false,
        },
        create: {
            vehicleId,
            lastPlayerId: playerId,
            lastHealth: health,
            lastEngine: engine,
            isTaken: false,
        },
    });
    await (0, eventBus_1.emitEvent)("VEHICLE_RETURNED", {
        vehicleId,
        health,
        engine,
    });
}
