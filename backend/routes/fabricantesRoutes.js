import { Router } from "express";
import {
    listarFabricantes,
    crearFabricante,
    actualizarFabricante,
    eliminarFabricante
} from "../controllers/fabricantesController.js";
import { protegerRuta } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protegerRuta, listarFabricantes);
router.post("/", protegerRuta, crearFabricante);
router.put("/:id", protegerRuta, actualizarFabricante);
router.delete("/:id", protegerRuta, eliminarFabricante);

export default router;
