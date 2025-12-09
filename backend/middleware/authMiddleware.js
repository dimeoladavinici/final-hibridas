import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";

export const protegerRuta = async (req, res, next) => {
    let token;
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "No autorizado, falta token" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const usuario = await Usuario.findById(decoded.id).select("-password");
        if (!usuario) {
            return res.status(401).json({ message: "Usuario no encontrado" });
        }
        req.usuario = usuario;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token inválido o expirado" });
    }
};
