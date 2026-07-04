const express = require("express");
const router = express.Router();

const playerService = require("../services/player.service");
const { createPlayerSchema } = require("../validators/player.validator");

// GET /players
router.get("/", async (req, res, next) => {
  try {
    const players = await playerService.getAllPlayers();
    res.json(players);
  } catch (error) {
    next(error);
  }
});

// GET /players/:steamHex
router.get("/:steamHex", async (req, res, next) => {
  try {
    const player = await playerService.getPlayerBySteamHex(
      req.params.steamHex
    );

    if (!player) {
      return res.status(404).json({
        message: "Player not found",
      });
    }

    res.json(player);
  } catch (error) {
    next(error);
  }
});

// POST /players
router.post("/", async (req, res, next) => {
  try {
    const data = createPlayerSchema.parse(req.body);

    const player = await playerService.createPlayer(data);

    res.status(201).json(player);
  } catch (error) {
    next(error);
  }
});

// PATCH /players/:id
router.patch("/:id", async (req, res, next) => {
  try {
    const player = await playerService.updatePlayer(
      req.params.id,
      req.body
    );

    res.json(player);
  } catch (error) {
    next(error);
  }
});

module.exports = router;