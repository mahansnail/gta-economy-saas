import express from "express";
import { returnVehicleController } from "../controllers/vehicleController";

const router = express.Router();

router.post("/vehicle/return", returnVehicleController);

export default router;