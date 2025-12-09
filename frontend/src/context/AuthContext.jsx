
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        const savedUser = localStorage.getItem("usuario");
        if (savedToken && savedUser) {
            setToken(savedToken);
            setUsuario(JSON.parse(savedUser));
        }
        setCargando(false);
    }, []);

    const login = async ({ email, password }) => {
        const res = await api.post("/usuarios/login", { email, password });
        setToken(res.data.token);
        setUsuario(res.data.usuario);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
    };

    const register = async ({ nombre, email, password }) => {
        const res = await api.post("/usuarios/register", { nombre, email, password });
        setToken(res.data.token);
        setUsuario(res.data.usuario);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
    };

    const logout = async () => {
        try {
            await api.post("/usuarios/logout");
        } catch (e) { }
        setToken(null);
        setUsuario(null);
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
    };

    return (
        <AuthContext.Provider value={{ usuario, token, cargando, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

