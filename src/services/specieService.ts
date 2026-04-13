import prisma from "../config/database.js";

const create = async (data: any) => {
  const { zones: zoneIds, ...rest } = data;

  return prisma.species.create({
    data: {
      ...rest,
      ...(zoneIds?.length && {
        zones: { connect: zoneIds.map((id: number) => ({ id })) },
      }),
    },
    include: { zones: true },
  });
};

const getAll = async (filters: any) => {
  const where: any = {};

  if (filters.type) {
    where.type = filters.type;
  }

  if (filters.status) {
    where.protectionStatus = filters.status;
  }

  if (filters.search) {
    where.commonName = {
      contains: filters.search,
      mode: "insensitive",
    };
  }

  return prisma.species.findMany({
    where,
  });
};

const getById = async (id: number) => {
  return prisma.species.findUniqueOrThrow({
    where: { id },

    include: {
      zones: true,

      observations: {
        orderBy: {
          observedAt: "desc",
        },

        take: 10,
      },
    },
  });
};

const update = async (id: number, data: any) => {
  const { zones: zoneIds, ...rest } = data;

  return prisma.species.update({
    where: { id },
    data: {
      ...rest,
      ...(zoneIds && {
        zones: { set: zoneIds.map((id: number) => ({ id })) },
      }),
    },
    include: { zones: true },
  });
};

const remove = async (id: number) => {
  await prisma.observation.deleteMany({ where: { speciesId: id } });
  return prisma.species.delete({ where: { id } });
};

const addZone = async (speciesId: number, zoneId: number) => {
  return prisma.species.update({
    where: {
      id: speciesId,
    },
    data: {
      zones: {
        connect: {
          id: zoneId,
        },
      },
    },
    include: { zones: true },
  });
};

const removeZone = async (speciesId: number, zoneId: number) => {
  const species = await prisma.species.findUniqueOrThrow({
    where: { id: speciesId },
    include: { zones: { where: { id: zoneId } } },
  });

  if (species.zones.length === 0) {
    throw new Error(`La zone ${zoneId} n'est pas associée à cette espèce`);
  }

  return prisma.species.update({
    where: { id: speciesId },
    data: { zones: { disconnect: { id: zoneId } } },
    include: { zones: true },
  });
};

export default {
  create,
  getAll,
  getById,
  update,
  remove,
  addZone,
  removeZone,
};
