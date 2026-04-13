import prisma from "../config/database.js";

const create = async (data: any) => {
  const { species: speciesIds, ...rest } = data;

  return prisma.zone.create({
    data: {
      ...rest,
      ...(speciesIds?.length && {
        species: { connect: speciesIds.map((id: number) => ({ id })) },
      }),
    },
    include: { species: true },
  });
};

const getAll = async () => {
  return prisma.zone.findMany();
};

const getById = async (id: number) => {
  return prisma.zone.findUniqueOrThrow({
    where: { id },

    include: {
      species: true,
    },
  });
};

const update = async (id: number, data: any) => {
  const { species: speciesIds, ...rest } = data;

  return prisma.zone.update({
    where: { id },
    data: {
      ...rest,
      ...(speciesIds && {
        species: { set: speciesIds.map((id: number) => ({ id })) },
      }),
    },
    include: { species: true },
  });
};

const remove = async (id: number) => {
  await prisma.observation.deleteMany({ where: { zoneId: id } });
  return prisma.zone.delete({ where: { id } });
};

export default {
  create,
  getAll,
  getById,
  update,
  remove,
};
