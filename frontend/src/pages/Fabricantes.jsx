
import { useEffect, useState } from "react";
import api from "../services/api";

const Fabricantes = () => {
    const [items, setItems] = useState([]);
    const [nombre, setNombre] = useState("");
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");

    const cargar = async () => {
        try {
            setError("");
            const res = await api.get("/fabricantes");
            setItems(res.data || []);
        } catch (e) {
            setError("No se pudieron cargar los fabricantes");
        }
    };

    useEffect(() => {
        cargar();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!nombre.trim()) return;
        try {
            setError("");
            if (editId) {
                await api.put(`/fabricantes/${editId}`, { nombre });
            } else {
                await api.post("/fabricantes", { nombre });
            }
            setNombre("");
            setEditId(null);
            await cargar();
        } catch (e) {
            setError(e.response?.data?.message || "Error al guardar");
        }
    };

    const handleEdit = (fab) => {
        setEditId(fab._id);
        setNombre(fab.nombre);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("¿Eliminar fabricante?")) return;
        try {
            setError("");
            await api.delete(`/fabricantes/${id}`);
            await cargar();
        } catch (e) {
            setError(e.response?.data?.message || "No se pudo eliminar");
        }
    };

    return (
        <div className="container main-content">
            <h2 className="mb-3">Fabricantes</h2>
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <form className="mb-4" onSubmit={handleSubmit}>
                <div className="row g-2">
                    <div className="col-9 col-sm-10">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Nombre del fabricante"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </div>
                    <div className="col-3 col-sm-2 d-grid">
                        <button type="submit" className="btn btn-primary">
                            {editId ? "Actualizar" : "Agregar"}
                        </button>
                    </div>
                </div>
            </form>

            {!items.length ? (
                <p>No hay fabricantes cargados.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th style={{ width: "160px" }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((fab) => (
                                <tr key={fab._id}>
                                    <td>{fab.nombre}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-outline-secondary me-2"
                                            onClick={() => handleEdit(fab)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => handleDelete(fab._id)}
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

export default Fabricantes;

