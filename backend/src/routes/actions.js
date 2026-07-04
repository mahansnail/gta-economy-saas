import { addToQueue } from "../services/notificationQueue.js";
import { v4 as uuidv4 } from "uuid";

router.post("/car-damage", async (req, res) => {
  const { userId, gangId } = req.body;

  // 1. ثبت action
  await prisma.action.create({
    data: {
      userId,
      gangId,
      type: "car_damage",
      payload: { severity: "high" }
    }
  });

  // 2. ثبت جریمه
  const fine = addToQueue({
  id: uuidv4(),
  userId,
  message: `🚗 ماشینت خراب شد و 40000 جریمه شد`
    });

  // 3. ساخت نوتیفیکیشن
  await prisma.notification.create({
    data: {
      userId,
      title: "جریمه رانندگی",
      message: `ماشینت آسیب دیده و ${fine.amount} جریمه شد`
    }
  });

  res.json({ ok: true });
});
