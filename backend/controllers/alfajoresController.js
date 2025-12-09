import Alfajor from "../models/Alfajor.js";

export const listarAlfajoresPublic = async (req, res, next) => {
    try {
        const items = await Alfajor.find()
            .populate("fabricante", "nombre")
            .sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        next(err);
    }
};

export const listarAlfajores = async (req, res, next) => {
    try {
        const items = await Alfajor.find()
            .populate("fabricante", "nombre")
            .sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        next(err);
    }
};

export const obtenerAlfajor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const item = await Alfajor.findById(id).populate("fabricante", "nombre");
        if (!item) {
            res.status(404);
            throw new Error("Alfajor no encontrado");
        }
        res.json(item);
    } catch (err) {
        next(err);
    }
};

export const crearAlfajor = async (req, res, next) => {
    try {
        const { nombre, descripcion, precio, stock, fabricante, imagenUrl } = req.body;

        if (!nombre || !precio || !fabricante) {
            res.status(400);
            throw new Error("Nombre, precio y fabricante son obligatorios");
        }

        const item = await Alfajor.create({
            nombre: nombre.trim(),
            descripcion: descripcion?.trim() || "",
            precio,
            stock: stock ?? 0,
            fabricante,
            imagenUrl: imagenUrl?.trim() || ""
        });

        const poblado = await item.populate("fabricante", "nombre");
        res.status(201).json(poblado);
    } catch (err) {
        next(err);
    }
};

export const actualizarAlfajor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, precio, stock, fabricante, imagenUrl } = req.body;

        const item = await Alfajor.findById(id);
        if (!item) {
            res.status(404);
            throw new Error("Alfajor no encontrado");
        }

        if (nombre !== undefined) item.nombre = nombre.trim();
        if (descripcion !== undefined) item.descripcion = descripcion.trim();
        if (precio !== undefined) item.precio = precio;
        if (stock !== undefined) item.stock = stock;
        if (fabricante !== undefined) item.fabricante = fabricante;
        if (imagenUrl !== undefined) item.imagenUrl = imagenUrl.trim();

        await item.save();
        const poblado = await item.populate("fabricante", "nombre");
        res.json(poblado);
    } catch (err) {
        next(err);
    }
};

export const eliminarAlfajor = async (req, res, next) => {
    try {
        const { id } = req.params;
        const item = await Alfajor.findById(id);
        if (!item) {
            res.status(404);
            throw new Error("Alfajor no encontrado");
        }
        await item.deleteOne();
        res.json({ message: "Alfajor eliminado" });
    } catch (err) {
        next(err);
    }
};
