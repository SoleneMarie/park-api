import prisma from "../config/database.js";

const create = async (data: any) => {
  const { observedAt, ...rest } = data;

  return prisma.observation.create({
    data: {
      ...rest,
      observedAt: new Date(observedAt),
    },
    include: {
      species: { select: { commonName: true } },
      zone: { select: { name: true } },
    },
  });
};

const getAll = async (filters: any) => {
  const page = Number(filters.page) || 1;
  const perPage = Number(filters.perPage) || 20;
  const skip = (page - 1) * perPage;

  const where: any = {};

  if (filters.zoneId) {
    where.zoneId = Number(filters.zoneId);
  }

  if (filters.speciesId) {
    where.speciesId = Number(filters.speciesId);
  }

  const observations = await prisma.observation.findMany({
    where,
    skip,
    take: perPage,
    orderBy: {
      observedAt: "desc",
    },
    include: {
      species: {
        select: {
          commonName: true,
        },
      },
      zone: {
        select: {
          name: true,
        },
      },
    },
  });

  const total = await prisma.observation.count({
    where,
  });

  const totalPages = Math.ceil(total / perPage);

  return {
    data: observations,

    meta: {
      page,
      perPage,
      total,
      totalPages,
    },
  };
};

const getById = async (id: number) => {
  return prisma.observation.findUniqueOrThrow({
    where: { id },

    include: {
      species: {
        select: {
          commonName: true,
        },
      },

      zone: {
        select: {
          name: true,
        },
      },
    },
  });
};

const remove = async (id: number) => {
  return prisma.observation.delete({
    where: { id },
  });
};

export default {
  create,
  getAll,
  getById,
  remove,
};
