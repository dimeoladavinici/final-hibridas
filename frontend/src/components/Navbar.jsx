import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, usuario, logout } = useAuth();
    const navigate = useNavigate();
    const [abierto, setAbierto] = useState(false);

    const currentUser = user || usuario;

    const esAdmin =
        currentUser &&
        (currentUser.isAdmin ||
            currentUser.rol === "admin" ||
            currentUser.email === "admin@admin.com");

    const handleToggle = () => {
        setAbierto(prev => !prev);
    };

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
            <div className="container">
                <Link className="navbar-brand" to="/alfajores">
                    AlfajoresApp
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={handleToggle}
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className={`collapse navbar-collapse ${abierto ? "show" : ""}`}>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/alfajores"
                                onClick={() => setAbierto(false)}
                            >
                                Catálogo
                            </NavLink>
                        </li>

                        {currentUser && (
                            <>
                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link"
                                        to="/alfajores/listado"
                                        onClick={() => setAbierto(false)}
                                    >
                                        Alfajores
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link"
                                        to="/alfajores/nuevo"
                                        onClick={() => setAbierto(false)}
                                    >
                                        Crear Alfajor
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link"
                                        to="/fabricantes"
                                        onClick={() => setAbierto(false)}
                                    >
                                        Fabricantes
                                    </NavLink>
                                </li>
                                {esAdmin && (
                                    <li className="nav-item">
                                        <NavLink
                                            className="nav-link"
                                            to="/usuarios"
                                            onClick={() => setAbierto(false)}
                                        >
                                            Usuarios
                                        </NavLink>
                                    </li>
                                )}
                            </>
                        )}
                    </ul>

                    <ul className="navbar-nav ms-auto">
                        {currentUser ? (
                            <>
                                <li className="nav-item">
                                    <span className="navbar-text me-3">
                                        {currentUser.nombre || currentUser.email}
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className="btn btn-outline-light btn-sm"
                                        onClick={handleLogout}
                                    >
                                        Salir
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item me-2">
                                    <NavLink
                                        className="btn btn-outline-light btn-sm"
                                        to="/login"
                                        onClick={() => setAbierto(false)}
                                    >
                                        Iniciar sesión
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className="btn btn-warning btn-sm"
                                        to="/register"
                                        onClick={() => setAbierto(false)}
                                    >
                                        Registrar
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
