import { Router } from "express";

import zoneController from "../controllers/zoneController.js";
import validate from "../middlewares/validate.js";
import { createZoneSchema, updateZoneSchema } from "../schemas/zoneSchemas.js";
import { paramsIdSchema } from "../schemas/paramsSchema.js";

const router = Router();

router.get("/", zoneController.getAll);
router.get("/:id", validate(paramsIdSchema), zoneController.getById);
router.post("/", validate(createZoneSchema), zoneController.create);
router.put("/:id", validate(updateZoneSchema), zoneController.update);
router.delete("/:id", validate(paramsIdSchema), zoneController.remove);

export default router;
