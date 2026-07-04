import { prisma } from "../prisma";
import { emitEvent } from "../events/eventBus";

export async function returnVehicle(
  playerId: string,
  vehicleId: string,
  health: number,
  engine: number
) {
  await prisma.vehicleState.upsert({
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

  await emitEvent("VEHICLE_RETURNED", {
    vehicleId,
    health,
    engine,
  });
}