import { Request, Response } from "express";

import asyncHandler from "../middlewares/asyncHandler.js";

import speciesService from "../services/specieService.js";

const create = asyncHandler(async (req: Request, res: Response) => {
  const species = await speciesService.create(req.body);

  res.status(201).json(species);
});

const getAll = asyncHandler(async (req: Request, res: Response) => {
  const species = await speciesService.getAll(req.query);

  res.json(species);
});

const getById = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const species = await speciesService.getById(id);

  res.json(species);
});

const update = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const species = await speciesService.update(id, req.body);

  res.json(species);
});

const remove = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  await speciesService.remove(id);

  res.status(204).send();
});

const addZone = asyncHandler(async (req: Request, res: Response) => {
  const speciesId = Number(req.params.id);

  const { zoneId } = req.body;

  const species = await speciesService.addZone(speciesId, zoneId);

  res.json(species);
});

const removeZone = asyncHandler(async (req: Request, res: Response) => {
  const speciesId = Number(req.params.id);

  const zoneId = Number(req.params.zoneId);

  await speciesService.removeZone(speciesId, zoneId);

  res.status(204).send();
});

export default {
  create,
  getAll,
  getById,
  update,
  remove,
  addZone,
  removeZone,
};
