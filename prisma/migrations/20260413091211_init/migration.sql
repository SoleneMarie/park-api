/*
  Warnings:

  - Changed the type of `protectionStatus` on the `Species` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Species" DROP COLUMN "protectionStatus",
ADD COLUMN     "protectionStatus" TEXT NOT NULL;

-- DropEnum
DROP TYPE "ProtectionStatus";
