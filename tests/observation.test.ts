import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { mockPrisma } from "./mockPrisma.js";
import { PrismaClientKnownRequestError } from "../src/generated/internal/prismaNamespace.js";

jest.unstable_mockModule("../src/config/database.js", () => ({
  default: mockPrisma,
}));

const { default: observationService } =
  await import("../src/services/observationService.js");

beforeEach(() => {
  jest.clearAllMocks();
});

describe("observationService.create", () => {
  it("appelle prisma.observation.create avec les bonnes données et retourne le résultat", async () => {
    const input = {
      quantity: 3,
      notes: "Observation sur une crête rocheuse",
      observedAt: "2024-07-12",
      speciesId: 1,
      zoneId: 2,
    };

    const expected = {
      id: 1,
      ...input,
      observedAt: new Date("2024-07-12"),
    };

    (
      mockPrisma.observation.create as jest.MockedFunction<any>
    ).mockResolvedValue(expected);

    const result = await observationService.create(input);

    expect(mockPrisma.observation.create).toHaveBeenCalledWith({
      data: {
        quantity: 3,
        notes: "Observation sur une crête rocheuse",
        observedAt: new Date("2024-07-12"),
        speciesId: 1,
        zoneId: 2,
      },
      include: {
        species: { select: { commonName: true } },
        zone: { select: { name: true } },
      },
    });

    expect(result).toEqual(expected);
  });
});

describe("observationService.getAll", () => {
  it("appelle findMany avec les bons skip, take et orderBy", async () => {
    const observations = [{ id: 1 }, { id: 2 }];

    (
      mockPrisma.observation.findMany as jest.MockedFunction<any>
    ).mockResolvedValue(observations);
    (
      mockPrisma.observation.count as jest.MockedFunction<any>
    ).mockResolvedValue(2);

    const result = await observationService.getAll({ page: "2", perPage: "5" });

    expect(mockPrisma.observation.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        skip: 5,
        take: 5,
        orderBy: { observedAt: "desc" },
      }),
    );

    expect(result.meta).toEqual({
      page: 2,
      perPage: 5,
      total: 2,
      totalPages: 1,
    });
  });

  it("filtre par zoneId et speciesId si fournis", async () => {
    (
      mockPrisma.observation.findMany as jest.MockedFunction<any>
    ).mockResolvedValue([]);
    (
      mockPrisma.observation.count as jest.MockedFunction<any>
    ).mockResolvedValue(0);

    await observationService.getAll({ zoneId: "2", speciesId: "1" });

    expect(mockPrisma.observation.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { zoneId: 2, speciesId: 1 },
      }),
    );
  });
});

describe("observationService.getById", () => {
  it("propage l'erreur Prisma P2025 quand l'observation n'existe pas", async () => {
    const notFoundError = new PrismaClientKnownRequestError(
      "No Observation found",
      { code: "P2025", clientVersion: "7.7.0" },
    );

    (
      mockPrisma.observation.findUniqueOrThrow as jest.MockedFunction<any>
    ).mockRejectedValue(notFoundError);

    await expect(observationService.getById(999)).rejects.toMatchObject({
      code: "P2025",
    });
  });
});
