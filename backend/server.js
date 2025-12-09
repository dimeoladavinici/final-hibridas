// backend/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import conectarDB from "./config/db.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import alfajoresRoutes from "./routes/alfajoresRoutes.js";
import fabricantesRoutes from "./routes/fabricantesRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();
conectarDB();

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/", (req, res) => {
    res.send("API TP2 Apps Híbridas funcionando");
});

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/alfajores", alfajoresRoutes);
app.use("/api/fabricantes", fabricantesRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});
