import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getUsuarios, crearUsuarioAdmin, eliminarUsuario } from '../services/api'

function Usuarios() {
    const { user, usuario } = useAuth()
    const currentUser = user || usuario

    const [usuarios, setUsuarios] = useState([])
    const [cargando, setCargando] = useState(false)
    const [error, setError] = useState('')
    const [form, setForm] = useState({
        nombre: '',
        email: '',
        password: ''
    })

    const esAdmin =
        currentUser &&
        (currentUser.isAdmin ||
            currentUser.rol === 'admin' ||
            currentUser.email === 'admin@admin.com')

    if (!currentUser) return <Navigate to="/login" />
    if (!esAdmin) return <Navigate to="/alfajores" />

    const cargarUsuarios = async () => {
        try {
            setCargando(true)
            setError('')
            const { data } = await getUsuarios()
            setUsuarios(data)
        } catch (e) {
            setError('No se pudieron cargar los usuarios')
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargarUsuarios()
    }, [])

    const handleChange = e => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async e => {
        e.preventDefault()
        try {
            setError('')
            await crearUsuarioAdmin(form)
            setForm({ nombre: '', email: '', password: '' })
            await cargarUsuarios()
        } catch (e) {
            setError('No se pudo crear el usuario')
        }
    }

    const handleDelete = async id => {
        const usuarioFila = usuarios.find(u => u._id === id)
        if (!usuarioFila) return

        if (
            usuarioFila.email === 'admin@admin.com' ||
            usuarioFila.isAdmin ||
            usuarioFila.rol === 'admin'
        ) {
            alert('No podés eliminar al admin principal')
            return
        }

        const ok = window.confirm('¿Seguro que querés eliminar este usuario?')
        if (!ok) return

        try {
            setError('')
            await eliminarUsuario(id)
            await cargarUsuarios()
        } catch (e) {
            setError('No se pudo eliminar el usuario')
        }
    }

    return (
        <div className="container mt-4">
            {/* <h1 className="mb-4">Usuarios</h1> */}

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row">
                <div className="col-md-5 mb-4">
                    <h2 className="h5 mb-3">Crear nuevo usuario</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input
                                type="text"
                                className="form-control"
                                name="nombre"
                                value={form.nombre}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                            crear nuevo usuario
                        </button>
                    </form>
                </div>

                <div className="col-md-7">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h2 className="h5 mb-0">Listado de usuarios</h2>
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            onClick={cargarUsuarios}
                        >
                            Refrescar
                        </button>
                    </div>

                    {cargando ? (
                        <p>Cargando...</p>
                    ) : (
                        <table className="table table-striped table-hover table-sm">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Rol</th>
                                    <th style={{ width: '120px' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usuarios.map(u => (
                                    <tr key={u._id}>
                                        <td>{u.nombre}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            {u.isAdmin ||
                                                u.rol === 'admin' ||
                                                u.email === 'admin@admin.com'
                                                ? 'Admin'
                                                : 'Usuario'}
                                        </td>
                                        <td>
                                            <button
                                                type="button"
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => handleDelete(u._id)}
                                                disabled={
                                                    u.email === 'admin@admin.com' ||
                                                    u.isAdmin ||
                                                    u.rol === 'admin'
                                                }
                                            >
                                                Borrar usuario
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {usuarios.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="text-center">
                                            No hay usuarios cargados
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Usuarios
