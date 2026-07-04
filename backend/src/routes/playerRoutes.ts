import express from "express";
import { upsertPlayer } from "../controllers/playerController";

const router = express.Router();

router.post("/player", upsertPlayer);

export default router;