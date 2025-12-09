import Fabricante from "../models/Fabricante.js";

export const listarFabricantes = async (req, res, next) => {
    try {
        const items = await Fabricante.find().sort({ nombre: 1 });
        res.json(items);
    } catch (err) {
        next(err);
    }
};

export const crearFabricante = async (req, res, next) => {
    try {
        const { nombre } = req.body;
        if (!nombre || !nombre.trim()) {
            res.status(400);
            throw new Error("El nombre es obligatorio");
        }
        const item = await Fabricante.create({ nombre: nombre.trim() });
        res.status(201).json(item);
    } catch (err) {
        next(err);
    }
};

export const actualizarFabricante = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { nombre } = req.body;

        const item = await Fabricante.findById(id);
        if (!item) {
            res.status(404);
            throw new Error("Fabricante no encontrado");
        }

        if (nombre) item.nombre = nombre.trim();
        await item.save();

        res.json(item);
    } catch (err) {
        next(err);
    }
};

export const eliminarFabricante = async (req, res, next) => {
    try {
        const { id } = req.params;
        const item = await Fabricante.findById(id);
        if (!item) {
            res.status(404);
            throw new Error("Fabricante no encontrado");
        }
        await item.deleteOne();
        res.json({ message: "Fabricante eliminado" });
    } catch (err) {
        next(err);
    }
};
