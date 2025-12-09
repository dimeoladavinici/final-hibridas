
import { useEffect, useState } from "react";
import api from "../services/api";

const Catalogo = () => {
    const [alfajores, setAlfajores] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargar = async () => {
        try {
            setCargando(true);
            setError("");
            const res = await api.get("/alfajores/public");
            setAlfajores(res.data || []);
        } catch (e) {
            setError("No se pudo cargar el catálogo.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargar();
    }, []);

    if (cargando) {
        return (
            <div className="text-center my-5">
                <div className="spinner-border" role="status" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger mt-3" role="alert">
                {error}
            </div>
        );
    }

    if (!alfajores.length) {
        return (
            <div className="alert alert-info mt-3" role="alert">
                No hay alfajores publicados.
            </div>
        );
    }

    return (
        <div className="row">
            {alfajores.map((a) => (
                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={a._id}>
                    <div className="card h-100">
                        {a.imagenUrl && (
                            <img
                                src={a.imagenUrl}
                                alt={a.nombre}
                                className="card-img-top"
                            />
                        )}
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title">{a.nombre}</h5>
                            {a.fabricante && (
                                <h6 className="card-subtitle mb-2 text-muted">
                                    {a.fabricante.nombre}
                                </h6>
                            )}
                            {a.descripcion && (
                                <p className="card-text flex-grow-1">{a.descripcion}</p>
                            )}
                            <p className="fw-bold mb-1">
                                ${a.precio?.toFixed ? a.precio.toFixed(2) : a.precio}
                            </p>
                            <p className="text-muted mb-0">Stock: {a.stock ?? 0}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Catalogo;

