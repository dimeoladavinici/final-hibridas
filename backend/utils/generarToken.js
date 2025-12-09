import jwt from "jsonwebtoken";

const generarToken = (usuarioId) => {
    return jwt.sign(
        { id: usuarioId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES || "2h" }
    );
};

export default generarToken;
