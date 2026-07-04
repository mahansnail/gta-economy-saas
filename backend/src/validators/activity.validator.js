const { z } = require("zod");

const createActivitySchema = z.object({
  playerId: z.string().min(1),
  gangId: z.string().min(1),
  type: z.enum([
    "XP_GAIN",
    "VEHICLE_DAMAGED",
    "ENGINE_LOST",
    "FINE_ISSUED",
  ]),
  amount: z.number().int(),
  description: z.string().optional(),
});

module.exports = {
  createActivitySchema,
};