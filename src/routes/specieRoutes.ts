import { Router } from "express";

import speciesController from "../controllers/specieController.js";
import validate from "../middlewares/validate.js";
import {
  createSpeciesSchema,
  getAllSpeciesSchema,
  updateSpeciesSchema,
} from "../schemas/specieSchemas.js";
import { paramsIdSchema } from "../schemas/paramsSchema.js";

const router = Router();

router.get("/", validate(getAllSpeciesSchema), speciesController.getAll);
router.get("/:id", validate(paramsIdSchema), speciesController.getById);
router.post("/", validate(createSpeciesSchema), speciesController.create);
router.put("/:id", validate(updateSpeciesSchema), speciesController.update);
router.delete("/:id", validate(paramsIdSchema), speciesController.remove);

router.post("/:id/zones", validate(paramsIdSchema), speciesController.addZone);
router.delete(
  "/:id/zones/:zoneId",
  validate(paramsIdSchema),
  speciesController.removeZone,
);

export default router;
