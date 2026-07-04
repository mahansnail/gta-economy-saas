/*
  Warnings:

  - You are about to drop the column `balance` on the `Gang` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Gang` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `Gang` table. All the data in the column will be lost.
  - You are about to drop the column `maxMembers` on the `Gang` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Gang` table. All the data in the column will be lost.
  - You are about to drop the column `weeklyIncome` on the `Gang` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Server` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Server` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `Server` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Server` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."Server_slug_key";

-- AlterTable
ALTER TABLE "public"."Gang" DROP COLUMN "balance",
DROP COLUMN "createdAt",
DROP COLUMN "isActive",
DROP COLUMN "maxMembers",
DROP COLUMN "updatedAt",
DROP COLUMN "weeklyIncome";

-- AlterTable
ALTER TABLE "public"."Server" DROP COLUMN "createdAt",
DROP COLUMN "name",
DROP COLUMN "slug",
DROP COLUMN "updatedAt";

-- CreateTable
CREATE TABLE "public"."GangMember" (
    "id" TEXT NOT NULL,
    "gangId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'member',

    CONSTRAINT "GangMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."GangPermission" (
    "id" TEXT NOT NULL,
    "gangId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "GangPermission_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."GangMember" ADD CONSTRAINT "GangMember_gangId_fkey" FOREIGN KEY ("gangId") REFERENCES "public"."Gang"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GangPermission" ADD CONSTRAINT "GangPermission_gangId_fkey" FOREIGN KEY ("gangId") REFERENCES "public"."Gang"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
