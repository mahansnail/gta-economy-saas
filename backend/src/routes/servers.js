const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// ساخت سرور جدید
router.post("/", async (req, res) => {
  try {
    const { name, slug } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        error: "name و slug الزامی هستند"
      });
    }

    const server = await prisma.server.create({
      data: {
        name,
        slug
      }
    });

    res.json(server);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "خطا در ساخت سرور"
    });
  }
});

// گرفتن همه سرورها
router.get("/", async (req, res) => {
  const servers = await prisma.server.findMany();
  res.json(servers);
});

module.exports = router;