import "dotenv/config";
import { PrismaClient } from "./generated/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env["DATABASE_URL"]!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Début du seed...");

  await prisma.observation.deleteMany();
  await prisma.species.deleteMany();
  await prisma.zone.deleteMany();

  console.log("🧹 Base nettoyée");

  const zone1 = await prisma.zone.create({
    data: {
      name: "Vallée du Vénéon",
      type: "vallée",
      altitude: 1200,
      description: "Vallée alpine située dans le massif des Écrins",
    },
  });

  const zone2 = await prisma.zone.create({
    data: {
      name: "Plateau d'Emparis",
      type: "prairie",
      altitude: 2400,
      description: "Grand plateau d'altitude riche en biodiversité",
    },
  });

  const zone3 = await prisma.zone.create({
    data: {
      name: "Lac du Lauvitel",
      type: "lac",
      altitude: 1530,
      description: "Lac emblématique du Parc national des Écrins",
    },
  });

  const zone4 = await prisma.zone.create({
    data: {
      name: "Forêt de la Bérarde",
      type: "forêt",
      altitude: 1700,
      description: "Forêt alpine dense proche de la Bérarde",
    },
  });

  console.log("📍 Zones créées");

  const species1 = await prisma.species.create({
    data: {
      commonName: "Dahu des Alpes",
      scientificName: "Capra dahudis ibex",
      type: "mammifère",
      protectionStatus: "LC",

      zones: {
        connect: [{ id: zone2.id }, { id: zone3.id }],
      },
    },
  });

  const species2 = await prisma.species.create({
    data: {
      commonName: "Aigle royal",
      scientificName: "Aquila chrysaetos",
      type: "oiseau",
      protectionStatus: "LC",

      zones: {
        connect: [{ id: zone1.id }, { id: zone2.id }],
      },
    },
  });

  const species3 = await prisma.species.create({
    data: {
      commonName: "Lagopède alpin",
      scientificName: "Lagopus muta",
      type: "oiseau",
      protectionStatus: "VU",

      zones: {
        connect: [{ id: zone2.id }, { id: zone3.id }],
      },
    },
  });

  const species4 = await prisma.species.create({
    data: {
      commonName: "Vipère aspic",
      scientificName: "Vipera aspis",
      type: "reptile",
      protectionStatus: "LC",

      zones: {
        connect: [{ id: zone1.id }, { id: zone4.id }],
      },
    },
  });

  const species5 = await prisma.species.create({
    data: {
      commonName: "Apollon",
      scientificName: "Parnassius apollo",
      type: "insecte",
      protectionStatus: "VU",

      zones: {
        connect: [{ id: zone2.id }, { id: zone4.id }],
      },
    },
  });

  const species6 = await prisma.species.create({
    data: {
      commonName: "Génépi",
      scientificName: "Artemisia genipi",
      type: "plante",
      protectionStatus: "NT",

      zones: {
        connect: [{ id: zone2.id }, { id: zone3.id }],
      },
    },
  });

  console.log("🐾 Espèces créées");

  await prisma.observation.createMany({
    data: [
      {
        quantity: 3,
        notes: "Observés sur une crête rocheuse",
        observedAt: new Date("2024-07-12"),
        speciesId: species1.id,
        zoneId: zone2.id,
      },
      {
        quantity: 1,
        notes: "Individu isolé",
        observedAt: new Date("2024-07-18"),
        speciesId: species2.id,
        zoneId: zone1.id,
      },
      {
        quantity: 5,
        notes: "Petit groupe en déplacement",
        observedAt: new Date("2024-06-25"),
        speciesId: species3.id,
        zoneId: zone2.id,
      },
      {
        quantity: 2,
        notes: "Observation près du lac",
        observedAt: new Date("2024-08-01"),
        speciesId: species1.id,
        zoneId: zone3.id,
      },
      {
        quantity: 7,
        notes: "Population active au soleil",
        observedAt: new Date("2024-07-30"),
        speciesId: species5.id,
        zoneId: zone4.id,
      },
      {
        quantity: 4,
        notes: "Présence sur prairie alpine",
        observedAt: new Date("2024-08-10"),
        speciesId: species6.id,
        zoneId: zone2.id,
      },
      {
        quantity: 2,
        notes: "Observation en forêt dense",
        observedAt: new Date("2024-06-15"),
        speciesId: species4.id,
        zoneId: zone4.id,
      },
      {
        quantity: 6,
        notes: "Groupe dispersé",
        observedAt: new Date("2024-07-05"),
        speciesId: species3.id,
        zoneId: zone3.id,
      },
    ],
  });

  console.log("👀 Observations créées");

  console.log("✅ Seed terminé !");
}

main()
  .catch((error) => {
    console.error("❌ Erreur de seed :", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
