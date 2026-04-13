import { jest } from "@jest/globals";

export const mockPrisma = {
  observation: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUniqueOrThrow: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
  },
  species: {
    findUniqueOrThrow: jest.fn(),
  },
  zone: {
    findUniqueOrThrow: jest.fn(),
  },
};
