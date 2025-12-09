
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { Schema, model } = mongoose;

const UsuarioSchema = new Schema(
    {
        nombre: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50
        },
        email: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        rol: {
            type: String,
            enum: ["admin", "user"],
            default: "user"
        }
    },
    { timestamps: true }
);

UsuarioSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

UsuarioSchema.methods.compararPassword = async function (passwordPlano) {
    return bcrypt.compare(passwordPlano, this.password);
};

export default model("Usuario", UsuarioSchema);
