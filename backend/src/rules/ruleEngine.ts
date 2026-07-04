import { vehicleOwnershipRule } from "./vehicleOwnershipRule";

export async function runRules(event: any) {
  const { type, payload } = event;

  if (type === "VEHICLE_RETURNED") {
    await vehicleOwnershipRule(payload.vehicleId);
  }

  if (type === "VEHICLE_IMPOUNDED") {
    await vehicleOwnershipRule(payload.vehicleId);
  }
}