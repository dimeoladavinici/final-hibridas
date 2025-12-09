
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const AlfajoresListado = () => {
    const [items, setItems] = useState([]);
    const [error, setError] = useState("");

    const cargar = async () => {
        try {
            setError("");
            const res = await api.get("/alfajores");
            setItems(res.data || []);
        } catch (e) {
            setError("No se pudieron cargar los alfajores");
        }
    };

    useEffect(() => {
        cargar();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("¿Eliminar alfajor?")) return;
        try {
            await api.delete(`/alfajores/${id}`);
            await cargar();
        } catch (e) {
            setError("No se pudo eliminar");
        }
    };

    return (
        <div className="container main-content">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Alfajores</h2>
                <Link className="btn btn-success" to="/alfajores/nuevo">
                    Nuevo Alfajor
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {!items.length ? (
                <p>No hay alfajores cargados.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Fabricante</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th style={{ width: "180px" }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((a) => (
                                <tr key={a._id}>
                                    <td>{a.nombre}</td>
                                    <td>{a.fabricante?.nombre}</td>
                                    <td>${a.precio}</td>
                                    <td>{a.stock}</td>
                                    <td>
                                        <Link
                                            className="btn btn-sm btn-outline-primary me-2"
                                            to={`/alfajores/${a._id}/editar`}
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => handleDelete(a._id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AlfajoresListado;

