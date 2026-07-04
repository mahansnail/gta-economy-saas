const { z } = require("zod");

const vehicleFineSchema = z.object({
  steamHex: z.string().min(1),
  vehicleHealth: z.number().min(0).max(100),
});

module.exports = {
  vehicleFineSchema,
};