"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emitEvent = emitEvent;
const ruleEngine_1 = require("../rules/ruleEngine");
async function emitEvent(type, payload) {
    console.log("📡 EVENT:", type, payload);
    // 🔥 اینجا مغز سیستم وصل میشه
    await (0, ruleEngine_1.runRules)({ type, payload });
    return { type, payload };
}
