
export const esAdmin = (req, res, next) => {
    if (req.usuario && req.usuario.rol === "admin") {
        return next();
    }
    res.status(403).json({ message: "Acceso denegado: solo administradores" });
};
