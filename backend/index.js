
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import alfajoresRoutes from "./routes/alfajoresRoutes.js";
import fabricantesRoutes from "./routes/fabricantesRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("API TP2 Alfajores funcionando");
});

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/alfajores", alfajoresRoutes);
app.use("/api/fabricantes", fabricantesRoutes);

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`Servidor backend escuchando en puerto ${port}`);
});

