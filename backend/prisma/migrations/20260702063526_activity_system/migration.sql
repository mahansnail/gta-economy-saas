/*
  Warnings:

  - You are about to drop the column `xp` on the `Player` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[steamHex]` on the table `Player` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `steamHex` to the `Player` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."ActivityType" AS ENUM ('XP_GAIN', 'VEHICLE_DAMAGED', 'ENGINE_LOST', 'FINE_ISSUED');

-- AlterTable
ALTER TABLE "public"."Player" DROP COLUMN "xp",
ADD COLUMN     "gameLevel" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "steamHex" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "public"."Activity" (
    "id" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,
    "gangId" TEXT NOT NULL,
    "type" "public"."ActivityType" NOT NULL,
    "amount" INTEGER NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Activity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Player_steamHex_key" ON "public"."Player"("steamHex");

-- AddForeignKey
ALTER TABLE "public"."Activity" ADD CONSTRAINT "Activity_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "public"."Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Activity" ADD CONSTRAINT "Activity_gangId_fkey" FOREIGN KEY ("gangId") REFERENCES "public"."Gang"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
