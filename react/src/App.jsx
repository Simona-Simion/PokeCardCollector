import { useState } from "react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import ColeccionPage from "./pages/ColeccionPage";
import TiendaPage from "./pages/TiendaPage";
import MazoPage from "./pages/MazoPage";
import SocialPage from "./pages/SocialPage";

function App() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [usuario, setUsuario] = useState(
        JSON.parse(localStorage.getItem("usuario")) || null
    );
    const [paginaActual, setPaginaActual] = useState("tienda");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setToken(null);
        setUsuario(null);
    };

    const renderPagina = () => {
        if (paginaActual === "tienda") {
            return (
                <TiendaPage
                    setPaginaActual={setPaginaActual}
                    usuario={usuario}
                    setUsuario={setUsuario}
                />
            );
        }

        if (paginaActual === "coleccion") {
            return <ColeccionPage />;
        }

        if (paginaActual === "mazos") {
            return <MazoPage />;
        }

        if (paginaActual === "social") {
            return <SocialPage />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-yellow-50 text-slate-900">
            {token ? (
                <>
                    <Navbar
                         paginaActual={paginaActual}
                            setPaginaActual={setPaginaActual}
                            onLogout={logout}
                            usuario={usuario}
                            setUsuario={setUsuario}
                    />

                    <main className="mx-auto max-w-6xl px-6 py-8">
                        {renderPagina()}
                    </main>
                </>
            ) : (
                <LoginPage setToken={setToken} setUsuario={setUsuario} />
            )}
        </div>
    );
}

export default App;