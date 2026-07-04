// src/services/baleService.ts

export const sendBaleMessage = async (
  baleUserId: string,
  message: string
) => {
  try {
    // فعلاً نسخه ساده (fake sender)
    console.log("📨 [BALE BOT MESSAGE]");
    console.log("To:", baleUserId);
    console.log("Message:", message);

    return true;
  } catch (error) {
    console.error("❌ Bale send error:", error);
    return false;
  }
};