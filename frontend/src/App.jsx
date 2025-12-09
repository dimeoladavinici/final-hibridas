
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import AlfajoresApp from "./pages/AlfajoresApp";
import Catalogo from "./pages/Catalogo";
import AlfajoresListado from "./pages/AlfajoresListado";
import AlfajorForm from "./pages/AlfajorForm";
import Fabricantes from "./pages/Fabricantes";
import Usuarios from './pages/Usuarios'
import Login from "./pages/Login";
import Register from "./pages/Register";

const RutaPrivada = ({ children }) => {
    const { usuario, cargando } = useAuth();
    if (cargando) return null;
    if (!usuario) return <Navigate to="/login" replace />;
    return children;
};

const AppInner = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Navigate to="/alfajores" replace />} />
                <Route path="/alfajores" element={<AlfajoresApp />} />
                <Route path="/catalogo" element={<Catalogo />} />
                <Route
                    path="/alfajores/listado"
                    element={
                        <RutaPrivada>
                            <AlfajoresListado />
                        </RutaPrivada>
                    }
                />
                <Route
                    path="/alfajores/nuevo"
                    element={
                        <RutaPrivada>
                            <AlfajorForm />
                        </RutaPrivada>
                    }
                />
                <Route
                    path="/alfajores/:id/editar"
                    element={
                        <RutaPrivada>
                            <AlfajorForm />
                        </RutaPrivada>
                    }
                />
                <Route
                    path="/fabricantes"
                    element={
                        <RutaPrivada>
                            <Fabricantes />
                        </RutaPrivada>
                    }
                />
                <Route path="/usuarios" element={<Usuarios />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="*" element={<Navigate to="/alfajores" replace />} />
            </Routes>
        </>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <AppInner />
        </AuthProvider>
    );
};

export default App;

