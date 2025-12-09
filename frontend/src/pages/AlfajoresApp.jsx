
import Catalogo from "./Catalogo";

const AlfajoresApp = () => {
    return (
        <div className="container main-content">
            <div className="mb-4 text-center">
                <h1 className="mb-2">Catálogo de Alfajores</h1>
                <p className="text-muted">
                    Explorá nuestros alfajores disponibles. Para administrar el catálogo y fabricantes, iniciá sesión. Para administrar usuarios, inicia sesión como admin.
                </p>
            </div>
            <Catalogo />
        </div>
    );
};

export default AlfajoresApp;

