import { getQueue, removeFromQueue } from "../services/notificationQueue.js";
import { sendToBale } from "../services/baleSender.js";

export function startNotificationWorker() {
  setInterval(async () => {
    const queue = getQueue();

    for (const item of queue) {
      try {
        await sendToBale(item.userId, item.message);
        removeFromQueue(item.id);
      } catch (err) {
        console.log("Failed sending:", err.message);
      }
    }
  }, 5000); // هر 5 ثانیه
}