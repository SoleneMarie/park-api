import { Router } from "express";

import observationController from "../controllers/observationController.js";
import validate from "../middlewares/validate.js";
import {
  createObservationSchema,
  getAllObservationsSchema,
} from "../schemas/observationSchema.js";
import { paramsIdSchema } from "../schemas/paramsSchema.js";

const router = Router();

router.get(
  "/",
  validate(getAllObservationsSchema),
  observationController.getAll,
);
router.get("/:id", validate(paramsIdSchema), observationController.getById);
router.post(
  "/",
  validate(createObservationSchema),
  observationController.create,
);
router.delete("/:id", validate(paramsIdSchema), observationController.remove);

export default router;
