const express = require("express");
const router = express.Router();

const prisma = require("../lib/prisma");
const notificationQueue = require("../services/notificationQueue.service");

// 📦 Activities
router.get("/activities", async (req, res) => {
  const activities = await prisma.activity.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      player: true,
      gang: true,
    },
  });

  res.json(activities);
});

// 📦 Queue
router.get("/queue", (req, res) => {
  res.json(notificationQueue.getAll());
});

module.exports = router;