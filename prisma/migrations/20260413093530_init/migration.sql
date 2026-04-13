/*
  Warnings:

  - You are about to drop the column `descriptionString` on the `Zone` table. All the data in the column will be lost.
  - Changed the type of `type` on the `Zone` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "ZoneType" AS ENUM ('vallée', 'forêt', 'lac', 'sommet', 'prairie', 'glacier');

-- CreateEnum
CREATE TYPE "SpeciesType" AS ENUM ('amphibien', 'oiseau', 'mammifère', 'reptile', 'poisson', 'insecte', 'mollusque', 'crustacé', 'arachnide', 'plante', 'champignon');

-- CreateEnum
CREATE TYPE "ProtectionStatus" AS ENUM ('LC', 'NT', 'VU', 'EN', 'CR');

-- AlterTable
ALTER TABLE "Zone" DROP COLUMN "descriptionString",
ADD COLUMN     "description" TEXT,
DROP COLUMN "type",
ADD COLUMN     "type" "ZoneType" NOT NULL;
