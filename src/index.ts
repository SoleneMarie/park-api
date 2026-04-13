import "dotenv/config";
import express from "express";

import errorHandler from "./middlewares/errorHandler.js";
import zoneRoutes from "./routes/zoneRoutes.js";
import specieRoutes from "./routes/specieRoutes.js";
import observationRoutes from "./routes/observationRoutes.js";

const app = express();

app.use(express.json());

app.use("/zones", zoneRoutes);
app.use("/species", specieRoutes);
app.use("/observations", observationRoutes);

app.use(errorHandler);

const PORT = process.env["PORT"] ?? 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
