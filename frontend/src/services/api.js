
import axios from "axios";

const api = axios.create({
    baseURL: "/api"
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


export const getUsuarios = () => api.get('/usuarios')
export const crearUsuarioAdmin = data => api.post('/usuarios', data)
export const actualizarUsuario = (id, data) => api.put(`/usuarios/${id}`, data)
export const eliminarUsuario = id => api.delete(`/usuarios/${id}`)

export default api;

