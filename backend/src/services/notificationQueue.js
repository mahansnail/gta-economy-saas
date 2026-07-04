const baleSender = require("./baleSender");

const queue = [];

/**
 * Add message to notification queue
 */
function enqueue(payload) {
  const job = {
    id: Date.now().toString(),
    ...payload,
    status: "PENDING",
    createdAt: new Date(),
  };

  queue.push(job);

  console.log("[QUEUE] Added:", job);

  return job;
}

/**
 * Get all queued messages (for debug / admin panel later)
 */
function getAll() {
  return queue;
}

/**
 * Process queue (send to Bale Bot)
 */
async function processQueue() {
  while (queue.length > 0) {
    const job = queue.shift();

    console.log("[QUEUE PROCESS]", job);

    try {
      await baleSender.sendMessage({
        playerId: job.playerId,
        message: job.message,
      });

      job.status = "SENT";
      job.sentAt = new Date();
    } catch (err) {
      console.error("[BALE ERROR]", err);

      job.status = "FAILED";
      job.error = err.message;
    }
  }
}

module.exports = {
  enqueue,
  getAll,
  processQueue,
};