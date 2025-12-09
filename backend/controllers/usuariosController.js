import Usuario from "../models/Usuario.js";
import generarToken from "../utils/generarToken.js";

export const registerUsuario = async (req, res, next) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            res.status(400);
            throw new Error("Todos los campos son obligatorios");
        }

        const existe = await Usuario.findOne({ email });
        if (existe) {
            res.status(400);
            throw new Error("El email ya está registrado");
        }

        let rol = "user";
        if (email.trim().toLowerCase() === "admin@admin.com") {
            rol = "admin";
        }

        const usuario = await Usuario.create({ nombre, email, password, rol });
        const token = generarToken(usuario._id);

        res.status(201).json({
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    } catch (error) {
        next(error);
    }
};

export const loginUsuario = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400);
            throw new Error("Email y contraseña son obligatorios");
        }

        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            res.status(401);
            throw new Error("Credenciales inválidas");
        }

        const esValido = await usuario.compararPassword(password);
        if (!esValido) {
            res.status(401);
            throw new Error("Credenciales inválidas");
        }

        const token = generarToken(usuario._id);

        res.json({
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    } catch (error) {
        next(error);
    }
};

export const logoutUsuario = async (req, res, next) => {
    try {
        res.json({ message: "Logout ok" });
    } catch (error) {
        next(error);
    }
};

export const refreshToken = async (req, res, next) => {
    try {
        const usuario = req.usuario;
        const token = generarToken(usuario._id);
        res.json({
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    } catch (error) {
        next(error);
    }
};

// ABM USUARIOS (solo admin)

export const listarUsuarios = async (req, res, next) => {
    try {
        const usuarios = await Usuario.find()
            .select("-password")
            .sort({ createdAt: -1 });
        res.json(usuarios);
    } catch (error) {
        next(error);
    }
};

export const obtenerUsuario = async (req, res, next) => {
    try {
        const { id } = req.params;
        const usuario = await Usuario.findById(id).select("-password");
        if (!usuario) {
            res.status(404);
            throw new Error("Usuario no encontrado");
        }
        res.json(usuario);
    } catch (error) {
        next(error);
    }
};

export const actualizarUsuario = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { nombre, email, password, rol } = req.body;

        const usuario = await Usuario.findById(id);
        if (!usuario) {
            res.status(404);
            throw new Error("Usuario no encontrado");
        }

        if (nombre !== undefined) usuario.nombre = nombre.trim();

        if (email !== undefined && email.trim() !== usuario.email) {
            const existe = await Usuario.findOne({ email: email.trim() });
            if (existe && existe._id.toString() !== id) {
                res.status(400);
                throw new Error("Ese email ya está en uso por otro usuario");
            }
            usuario.email = email.trim();
        }

        if (password !== undefined && password.trim()) {
            usuario.password = password.trim();
        }

        if (rol !== undefined) {
            usuario.rol = rol;
        }

        await usuario.save();
        const limpio = await Usuario.findById(id).select("-password");
        res.json(limpio);
    } catch (error) {
        next(error);
    }
};

export const eliminarUsuario = async (req, res, next) => {
    try {
        const { id } = req.params;

        const usuario = await Usuario.findById(id);
        if (!usuario) {
            res.status(404);
            throw new Error("Usuario no encontrado");
        }

        await usuario.deleteOne();
        res.json({ message: "Usuario eliminado" });
    } catch (error) {
        next(error);
    }
};
