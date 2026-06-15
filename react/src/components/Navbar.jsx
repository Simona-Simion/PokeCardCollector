import { recargarMonedas } from "../services/packService";


function Navbar({ paginaActual, setPaginaActual, onLogout, usuario, setUsuario }) {
    const claseBoton = (pagina) =>
        paginaActual === pagina
            ? "text-red-500 font-bold"
            : "text-slate-500 hover:text-red-500 transition";


    const recargarDesdeNavbar = async () => {
        try {
            const nuevoSaldo = await recargarMonedas(500);

            const usuarioActualizado = {
                ...usuario,
                monedas: nuevoSaldo,
            };

            localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));
            setUsuario(usuarioActualizado);
        } catch (error) {
            console.error("Error recargando monedas", error);
        }
    };

    return (
        <header className="border-b border-red-100 bg-white/80 backdrop-blur">
            <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
                <h1 className="text-2xl font-black tracking-wide">
                    <span className="text-red-500">Poke</span>
                    <span className="text-yellow-400">Card</span>
                    <span className="text-slate-900"> Collector</span>
                </h1>

                <nav className="flex items-center gap-4 text-sm font-medium flex-wrap justify-end">
                    <button onClick={() => setPaginaActual("tienda")} className={claseBoton("tienda")}>
                        Tienda
                    </button>

                    <button onClick={() => setPaginaActual("coleccion")} className={claseBoton("coleccion")}>
                        Colección
                    </button>

                    <button onClick={() => setPaginaActual("mazos")} className={claseBoton("mazos")}>
                        Mazos
                    </button>

                    <button onClick={() => setPaginaActual("social")} className={claseBoton("social")}>
                        Social
                    </button>

                    <div className="flex items-center gap-3 rounded-2xl bg-yellow-50 px-4 py-2 border border-yellow-100">
                        <span className="font-bold text-slate-700">
                            👤 {usuario?.nombreUsuario}
                        </span>

                        <span className="font-black text-yellow-600">
                            🪙 {usuario?.monedas ?? 0}
                        </span>

                        <button
                            onClick={recargarDesdeNavbar}
                            className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-slate-900 hover:bg-yellow-300 transition"
                        >
                            +500
                        </button>
                    </div>

                    <button
                        onClick={onLogout}
                        className="rounded-xl bg-red-500 px-4 py-2 text-white font-bold hover:bg-red-600 transition"
                    >
                        Salir
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;