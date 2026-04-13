import { Request, Response } from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import zoneService from "../services/zoneService.js";

const create = asyncHandler(async (req: Request, res: Response) => {
  const zone = await zoneService.create(req.body);

  res.status(201).json(zone);
});

const getAll = asyncHandler(async (_req: Request, res: Response) => {
  const zones = await zoneService.getAll();

  res.json(zones);
});

const getById = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const zone = await zoneService.getById(id);

  res.json(zone);
});


const update = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const zone = await zoneService.update(id, req.body);

  res.json(zone);
});

const remove = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  await zoneService.remove(id);

  res.status(204).send();
});

export default {
  create,
  getAll,
  getById,
  update,
  remove,
};
