import { runRules } from "../rules/ruleEngine";

type EventType =
  | "VEHICLE_RETURNED"
  | "VEHICLE_IMPOUNDED";

type EventPayload = {
  vehicleId: string;
  playerId?: string;
  health?: number;
  engine?: number;
};

export async function emitEvent(
  type: EventType,
  payload: EventPayload
) {
  console.log("📡 EVENT:", type, payload);

  // 🔥 اینجا مغز سیستم وصل میشه
  await runRules({ type, payload });

  return { type, payload };
}