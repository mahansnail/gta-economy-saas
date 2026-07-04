import { Request, Response } from "express";
import { returnVehicle } from "../services/vehicleService";

export async function returnVehicleController(
  req: Request,
  res: Response
) {
  try {
    const { playerId, vehicleId, health, engine } = req.body;

    await returnVehicle(
      playerId,
      vehicleId,
      health,
      engine
    );

    res.json({
      success: true,
      message: "Vehicle returned successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}