async function sendMessage({ playerId, message }) {
  console.log("[BALE BOT] Sending message:");
  console.log("To:", playerId);
  console.log("Message:", message);

  // فعلاً fake هست
  // بعداً API واقعی Bale اینجا میاد

  return true;
}

module.exports = {
  sendMessage,
};