/*
  Warnings:

  - You are about to drop the column `description` on the `Zone` table. All the data in the column will be lost.
  - Changed the type of `type` on the `Species` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `protectionStatus` on the `Species` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Species" DROP COLUMN "type",
ADD COLUMN     "type" "SpeciesType" NOT NULL,
DROP COLUMN "protectionStatus",
ADD COLUMN     "protectionStatus" "ProtectionStatus" NOT NULL;

-- AlterTable
ALTER TABLE "Zone" DROP COLUMN "description",
ADD COLUMN     "descriptionString" TEXT;
