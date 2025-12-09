import mongoose from "mongoose";

const { Schema, model } = mongoose;

const AlfajorSchema = new Schema(
    {
        nombre: {
            type: String,
            required: [true, "El nombre es obligatorio"],
            minlength: [3, "El nombre debe tener al menos 3 caracteres"],
            maxlength: [50, "El nombre no puede superar los 50 caracteres"],
            trim: true
        },
        descripcion: {
            type: String,
            maxlength: [300, "La descripción no puede superar los 300 caracteres"],
            trim: true
        },
        precio: {
            type: Number,
            required: [true, "El precio es obligatorio"],
            min: [0, "El precio no puede ser negativo"]
        },
        stock: {
            type: Number,
            default: 0,
            min: [0, "El stock no puede ser negativo"]
        },
        imagenUrl: {
            type: String,
            trim: true
        },
        fabricante: {
            type: Schema.Types.ObjectId,
            ref: "Fabricante",
            required: [true, "El fabricante es obligatorio"]
        }
    },
    { timestamps: true }
);

export default model("Alfajor", AlfajorSchema);
