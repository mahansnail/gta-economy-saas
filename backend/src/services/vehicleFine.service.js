const playerRepository = require("../repositories/player.repository");
const activityRepository = require("../repositories/activity.repository");
const notificationQueue = require("./notificationQueue.service");

async function issueVehicleFine({ steamHex, vehicleHealth }) {
  const player = await playerRepository.findBySteamHex(steamHex);

  if (!player) {
    throw new Error("Player not found");
  }

  // قانون جریمه
  if (vehicleHealth >= 80) {
    return {
      fined: false,
      message: "Vehicle is healthy",
    };
  }

  const fineAmount = 40000;

  // 1. ثبت Activity
  const activity = await activityRepository.create({
    playerId: player.id,
    gangId: player.gangId,
    type: "FINE_ISSUED",
    amount: fineAmount,
    description: `Vehicle Health: ${vehicleHealth}%`,
  });

  // 2. ارسال به Notification Queue
  notificationQueue.enqueue({
    type: "FINE_ISSUED",
    playerId: player.id,
    gangId: player.gangId,
    message: `Vehicle fine issued: ${fineAmount} for ${player.name}`,
  });

  // 3. پاسخ API
  return {
    fined: true,
    fineAmount,
    activity,
  };
}

module.exports = {
  issueVehicleFine,
};