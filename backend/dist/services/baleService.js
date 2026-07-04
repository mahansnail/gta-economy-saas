"use strict";
// src/services/baleService.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendBaleMessage = void 0;
const sendBaleMessage = async (baleUserId, message) => {
    try {
        // فعلاً نسخه ساده (fake sender)
        console.log("📨 [BALE BOT MESSAGE]");
        console.log("To:", baleUserId);
        console.log("Message:", message);
        return true;
    }
    catch (error) {
        console.error("❌ Bale send error:", error);
        return false;
    }
};
exports.sendBaleMessage = sendBaleMessage;
