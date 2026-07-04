"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runRules = runRules;
const vehicleOwnershipRule_1 = require("./vehicleOwnershipRule");
async function runRules(event) {
    const { type, payload } = event;
    if (type === "VEHICLE_RETURNED") {
        await (0, vehicleOwnershipRule_1.vehicleOwnershipRule)(payload.vehicleId);
    }
    if (type === "VEHICLE_IMPOUNDED") {
        await (0, vehicleOwnershipRule_1.vehicleOwnershipRule)(payload.vehicleId);
    }
}
