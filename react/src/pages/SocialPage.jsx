

import { useEffect, useState } from "react";
import { obtenerMazosSociales, votarMazo } from "../services/socialService";

function SocialPage() {
    const [mazos, setMazos] = useState([]);
    const [orden, setOrden] = useState("likes");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarMazos();
    }, [orden]);

    const cargarMazos = async () => {
        try {
            setCargando(true);
            const data = await obtenerMazosSociales(orden);
            setMazos(data);
        } catch (error) {
            console.error("Error cargando mazos sociales", error);
            setMensaje("No se pudieron cargar los mazos sociales.");
        } finally {
            setCargando(false);
        }
    };

    const votar = async (mazoId, tipo) => {
        try {
            await votarMazo(mazoId, tipo);
            await cargarMazos();
        } catch (error) {
            console.error("Error votando mazo", error);
            setMensaje("No se pudo registrar el voto.");
        }
    };

    if (cargando) {
        return <p className="text-slate-500">Cargando mazos sociales...</p>;
    }

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-3xl font-black text-slate-800">
                        Social
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Descubre mazos públicos de otros usuarios.
                    </p>
                </div>

                <select
                    value={orden}
                    onChange={(e) => setOrden(e.target.value)}
                    className="rounded-2xl border border-red-100 bg-white px-4 py-3 text-sm font-bold text-slate-600 shadow-sm"
                >
                    <option value="likes">Más valorados</option>
                    <option value="recientes">Más recientes</option>
                </select>
            </div>

            {mensaje && (
                <p className="mb-6 text-sm font-bold text-slate-600">
                    {mensaje}
                </p>
            )}

            {mazos.length === 0 ? (
                <p className="text-slate-500">
                    Todavía no hay mazos públicos disponibles.
                </p>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {mazos.map((mazo) => (
                        <div
                            key={mazo.mazoId}
                            className="bg-white rounded-3xl border border-red-100 shadow-md p-5"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm text-slate-500">
                                        Entrenador
                                    </p>
                                    <h3 className="text-xl font-black text-slate-800">
                                        {mazo.nombreUsuario}
                                    </h3>
                                </div>

                                <div className="text-right text-sm font-bold text-slate-500">
                                    <p>👍 {mazo.likes}</p>
                                    <p>👎 {mazo.dislikes}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3 mb-5">
                                {mazo.cartas.map((carta) => (
                                    <div
                                        key={`${mazo.mazoId}-${carta.posicion}`}
                                        className="rounded-2xl bg-red-50 p-3 text-center"
                                    >
                                        <img
                                            src={carta.pokemon.imagen}
                                            alt={carta.pokemon.nombre}
                                            className="w-16 h-16 object-contain mx-auto"
                                        />

                                        <p className="text-xs font-bold capitalize text-slate-700 mt-1">
                                            {carta.pokemon.nombre}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => votar(mazo.mazoId, "LIKE")}
                                    className={`flex-1 rounded-2xl py-3 text-sm font-bold transition ${
                                        mazo.miVoto === "LIKE"
                                            ? "bg-green-500 text-white"
                                            : "bg-green-50 text-green-700 hover:bg-green-100"
                                    }`}
                                >
                                    👍 Like
                                </button>

                                <button
                                    onClick={() =>
                                        votar(mazo.mazoId, "DISLIKE")
                                    }
                                    className={`flex-1 rounded-2xl py-3 text-sm font-bold transition ${
                                        mazo.miVoto === "DISLIKE"
                                            ? "bg-red-500 text-white"
                                            : "bg-red-50 text-red-700 hover:bg-red-100"
                                    }`}
                                >
                                    👎 Dislike
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SocialPage;