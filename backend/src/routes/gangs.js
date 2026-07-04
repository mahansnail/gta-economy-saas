const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// ساخت گنگ حرفه‌ای
router.post("/", async (req, res) => {
  try {
    const {
      name,
      slug,
      serverId,
      maxMembers
    } = req.body;

    if (!name || !slug || !serverId) {
      return res.status(400).json({
        error: "name, slug, serverId الزامی هستند"
      });
    }

    // چک اینکه server وجود دارد
    const server = await prisma.server.findUnique({
      where: { id: serverId }
    });

    if (!server) {
      return res.status(404).json({
        error: "Server پیدا نشد"
      });
    }
    const existingGang = await prisma.gang.findFirst({
      where: { serverId, slug }
    });

    if (existingGang) {
     return res.json({
      message: "Gang already exists, returning existing one",
      gang: existingGang
    });

    }
    const gang = await prisma.gang.create({
     data: { serverId, slug, name }
     });

    return res.json({
     message: "Gang created",
      gang
    }); 

    res.json(gang);

  } catch (error) {
  console.log("🔥 FULL ERROR:", error);

  res.status(500).json({
    error: error.message,
    code: error.code
  });
}
});
router.get("/", async (req, res) => {
  try {
    const gangs = await prisma.gang.findMany();

    res.json(gangs);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;