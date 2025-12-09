import mongoose from "mongoose";

const { Schema, model } = mongoose;

const FabricanteSchema = new Schema(
    {
        nombre: {
            type: String,
            required: [true, "El nombre es obligatorio"],
            minlength: [3, "El nombre debe tener al menos 3 caracteres"],
            maxlength: [30, "El nombre no puede superar los 30 caracteres"],
            trim: true
        }
    },
    { timestamps: true }
);

export default model("Fabricante", FabricanteSchema);
