const { z } = require("zod");

const createPlayerSchema = z.object({
 steamHex: z.string({
  error: "Steam Hex is required",
}).min(1, "Steam Hex is required"),

  name: z.string().min(2, "Player name is required"),

  gameLevel: z.number().int().min(1).default(1),

  wallet: z.number().int().min(0).default(0),

  score: z.number().int().min(0).default(0),

  gangId: z.string().min(1),

  rankId: z.string().min(1),
});

module.exports = {
  createPlayerSchema,
};