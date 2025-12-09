import { Router } from "express";
import {
    listarAlfajoresPublic,
    listarAlfajores,
    obtenerAlfajor,
    crearAlfajor,
    actualizarAlfajor,
    eliminarAlfajor
} from "../controllers/alfajoresController.js";
import { protegerRuta } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/public", listarAlfajoresPublic);
router.get("/", protegerRuta, listarAlfajores);
router.get("/:id", protegerRuta, obtenerAlfajor);
router.post("/", protegerRuta, crearAlfajor);
router.put("/:id", protegerRuta, actualizarAlfajor);
router.delete("/:id", protegerRuta, eliminarAlfajor);

export default router;
