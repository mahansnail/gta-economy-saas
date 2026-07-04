import express from "express";
import { PrismaClient } from "@prisma/client";
import { runRules } from "../rules/ruleEngine";

const prisma = new PrismaClient();

export async function upsertPlayer(req: express.Request, res: express.Response) {
  const { id, name, steamHex } = req.body;

  const player = await prisma.player.upsert({
    where: { id },
    update: { name },
    create: {
    id,
    name,
   steamHex,
    },
  });


  res.json(player);
}