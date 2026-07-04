const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");


// 📌 ساخت Rank
router.post("/", async (req, res) => {
  try {
    const { name, priority, gangId } = req.body;

    if (!name || !gangId) {
      return res.status(400).json({
        error: "name و gangId الزامی هستند"
      });
    }

    // چک گنگ
    const gang = await prisma.gang.findUnique({
      where: { id: gangId }
    });

    if (!gang) {
      return res.status(404).json({
        error: "Gang پیدا نشد"
      });
    }

    const rank = await prisma.rank.create({
      data: {
        name,
        priority: priority || 0,
        gangId
      }
    });

    res.json(rank);

  } catch (error) {
    console.error(error);

    // جلوگیری از duplicate name
    if (error.code === "P2002") {
      return res.status(400).json({
        error: "این اسم رنک قبلاً داخل این گنگ استفاده شده"
      });
    }

    res.status(500).json({
      error: "خطا در ساخت رنک"
    });
  }
});


// 📌 گرفتن همه رنک‌های یک گنگ
router.get("/:gangId", async (req, res) => {
  try {
    const { gangId } = req.params;

    const ranks = await prisma.rank.findMany({
      where: { gangId },
      orderBy: { priority: "desc" }
    });

    res.json(ranks);

  } catch (error) {
    res.status(500).json({
      error: "خطا در دریافت رنک‌ها"
    });
  }
});


// 📌 حذف رنک
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.rank.delete({
      where: { id }
    });

    res.json({ message: "Rank حذف شد" });

  } catch (error) {
    res.status(500).json({
      error: "خطا در حذف رنک"
    });
  }
});

module.exports = router;