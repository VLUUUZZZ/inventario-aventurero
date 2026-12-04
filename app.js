import express from "express";
import cors from "cors";
import inventarioRoutes from "./routes/inventario.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/inventario", inventarioRoutes);

export default app;
