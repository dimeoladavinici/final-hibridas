export const notFound = (req, res, next) => {
    const error = new Error(`No se encontró - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

export const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
    res.status(statusCode);
    res.json({
        message: err.message || "Error en el servidor",
        stack: process.env.NODE_ENV === "production" ? null : err.stack
    });
};
