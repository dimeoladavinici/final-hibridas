
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const AlfajorForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [fabricantes, setFabricantes] = useState([]);
    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        stock: "",
        fabricante: "",
        imagenUrl: ""
    });
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const cargarFabricantes = async () => {
        try {
            const res = await api.get("/fabricantes");
            setFabricantes(res.data || []);
        } catch (e) { }
    };

    const cargarAlfajor = async () => {
        if (!id) return;
        try {
            const res = await api.get(`/alfajores/${id}`);
            const a = res.data;
            setForm({
                nombre: a.nombre || "",
                descripcion: a.descripcion || "",
                precio: a.precio ?? "",
                stock: a.stock ?? "",
                fabricante: a.fabricante?._id || a.fabricante || "",
                imagenUrl: a.imagenUrl || ""
            });
        } catch (e) { }
    };

    useEffect(() => {
        cargarFabricantes();
        cargarAlfajor();
    }, [id]);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setCargando(true);
        try {
            const payload = {
                ...form,
                precio: Number(form.precio),
                stock: Number(form.stock)
            };
            if (id) {
                await api.put(`/alfajores/${id}`, payload);
            } else {
                await api.post("/alfajores", payload);
            }
            navigate("/alfajores/listado");
        } catch (err) {
            setError(err.response?.data?.message || "Error al guardar");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="container main-content">
            <h2 className="mb-3">{id ? "Editar Alfajor" : "Crear Alfajor"}</h2>
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-12 col-md-6">
                    <label className="form-label">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        className="form-control"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-12 col-md-6">
                    <label className="form-label">Fabricante</label>
                    <select
                        name="fabricante"
                        className="form-select"
                        value={form.fabricante}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccionar</option>
                        {fabricantes.map((f) => (
                            <option key={f._id} value={f._id}>
                                {f.nombre}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="col-12">
                    <label className="form-label">Descripción</label>
                    <textarea
                        name="descripcion"
                        className="form-control"
                        rows="3"
                        value={form.descripcion}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-6 col-md-3">
                    <label className="form-label">Precio</label>
                    <input
                        type="number"
                        step="0.01"
                        name="precio"
                        className="form-control"
                        value={form.precio}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-6 col-md-3">
                    <label className="form-label">Stock</label>
                    <input
                        type="number"
                        name="stock"
                        className="form-control"
                        value={form.stock}
                        onChange={handleChange}
                        required
                    />
                </div>
                {/* <div className="col-12">
                    <label className="form-label">URL de imagen</label>
                    <input
                        type="text"
                        name="imagenUrl"
                        className="form-control"
                        value={form.imagenUrl}
                        onChange={handleChange}
                    />
                </div> */}
                <div className="col-12">
                    <button
                        type="submit"
                        className="btn btn-success"
                        disabled={cargando}
                    >
                        {cargando ? "Guardando..." : "Guardar"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AlfajorForm;

