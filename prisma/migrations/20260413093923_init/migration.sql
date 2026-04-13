/*
  Warnings:

  - You are about to drop the column `descriptionString` on the `Zone` table. All the data in the column will be lost.
  - Changed the type of `type` on the `Species` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `protectionStatus` on the `Species` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `type` on the `Zone` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Species" DROP COLUMN "type",
ADD COLUMN     "type" TEXT NOT NULL,
DROP COLUMN "protectionStatus",
ADD COLUMN     "protectionStatus" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Zone" DROP COLUMN "descriptionString",
ADD COLUMN     "description" TEXT,
DROP COLUMN "type",
ADD COLUMN     "type" TEXT NOT NULL;

-- DropEnum
DROP TYPE "ProtectionStatus";

-- DropEnum
DROP TYPE "SpeciesType";

-- DropEnum
DROP TYPE "ZoneType";
