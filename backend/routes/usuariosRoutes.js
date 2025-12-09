import { Router } from "express";
import {
    registerUsuario,
    loginUsuario,
    logoutUsuario,
    refreshToken,
    listarUsuarios,
    obtenerUsuario,
    actualizarUsuario,
    eliminarUsuario
} from "../controllers/usuariosController.js";
import { protegerRuta } from "../middleware/authMiddleware.js";
import { esAdmin } from "../middleware/adminMiddleware.js";

const router = Router();


router.post("/register", registerUsuario);
router.post("/login", loginUsuario);
router.post("/logout", logoutUsuario);
router.post("/refresh", protegerRuta, refreshToken);


router.get("/", protegerRuta, esAdmin, listarUsuarios);
router.get("/:id", protegerRuta, esAdmin, obtenerUsuario);
router.put("/:id", protegerRuta, esAdmin, actualizarUsuario);
router.delete("/:id", protegerRuta, esAdmin, eliminarUsuario);

export default router;
