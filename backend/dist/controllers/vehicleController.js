"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.returnVehicleController = returnVehicleController;
const vehicleService_1 = require("../services/vehicleService");
async function returnVehicleController(req, res) {
    try {
        const { playerId, vehicleId, health, engine } = req.body;
        await (0, vehicleService_1.returnVehicle)(playerId, vehicleId, health, engine);
        res.json({
            success: true,
            message: "Vehicle returned successfully.",
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}
