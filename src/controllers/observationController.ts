import { Request, Response } from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import observationsService from "../services/observationService.js";

const create = asyncHandler(async (req: Request, res: Response) => {
  const observation = await observationsService.create(req.body);

  res.status(201).json(observation);
});

const getAll = asyncHandler(async (req: Request, res: Response) => {
  const result = await observationsService.getAll(req.query);

  res.json(result);
});

const getById = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const observation = await observationsService.getById(id);

  res.json(observation);
});

const remove = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  await observationsService.remove(id);

  res.status(204).send();
});

export default {
  create,
  getAll,
  getById,
  remove,
};
