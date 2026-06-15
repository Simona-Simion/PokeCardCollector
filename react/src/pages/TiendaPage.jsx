import { useState } from "react";
import { comprarPack, recargarMonedas } from "../services/packService";
import PackOpeningModal from "../components/PackOpeningModal";
import { limpiarPokedexCache } from "../services/collectionService";
import sobre_basico from "../assets/packs/sobre_basico.png";
import sobre_estandard from "../assets/packs/sobre_estandard.png";
import sobre_premium from "../assets/packs/sobre_premium.png";


const sobres = [
    {
        tipo: "BASICO",
        nombre: "Sobre Básico",
        precio: 50,
        cartas: 5,
        descripcion: "Ideal para empezar tu colección.",
        color: "from-red-400 to-yellow-300",
        imagen: sobre_basico,
    },
    {
        tipo: "ESTANDAR",
        nombre: "Sobre Estándar",
        precio: 100,
        cartas: 10,
        descripcion: "Más cartas, más posibilidades.",
        color: "from-blue-400 to-cyan-300",
        imagen: sobre_estandard,
    },
    {
        tipo: "PREMIUM",
        nombre: "Sobre Premium",
        precio: 200,
        cartas: 15,
        descripcion: "La mejor forma de completar tu Pokédex.",
        color: "from-purple-500 to-pink-400",
        imagen: sobre_premium,
    },
];

function TiendaPage({ setPaginaActual, usuario, setUsuario }) {
    const [mensaje, setMensaje] = useState("");
    const [sobreComprando, setSobreComprando] = useState(null);
    const [sobrePendiente, setSobrePendiente] = useState(null);
    const [ultimaCompra, setUltimaCompra] = useState(null);
    const [monedas, setMonedas] = useState(null);
    const [cartasObtenidas, setCartasObtenidas] = useState([]);
    const [mostrarApertura, setMostrarApertura] = useState(false);
    const [errorCompra, setErrorCompra] = useState("");

    const comprarSobre = async (sobre) => {
        try {
            setSobreComprando(sobre.tipo);
            setMensaje("");

            const data = await comprarPack(sobre.tipo);
            limpiarPokedexCache();

            setMonedas(data.monedasRestantes);
            const usuarioActualizado = {
                ...usuario,
                monedas: data.monedasRestantes,
            };

            localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));

            setUsuario(usuarioActualizado);
            setCartasObtenidas(data.cartas);
            setMostrarApertura(true);

            setUltimaCompra({
                nombre: sobre.nombre,
                cartas: data.cartas.length,
                monedasRestantes: data.monedasRestantes,
            });

            setSobrePendiente(null);
        } catch (error) {
            console.error("Error comprando sobre", error);
            setMensaje("No se pudo comprar el sobre. Revisa tus monedas.");
            setErrorCompra(
                    "No tienes monedas suficientes para comprar este sobre."
                );
        } finally {
            setSobreComprando(null);
        }
    };

    const recargar = async (cantidad) => {
        try {
            const nuevoSaldo = await recargarMonedas(cantidad);
            setMonedas(nuevoSaldo);
            setMensaje(`Has recargado ${cantidad} monedas.`);
        } catch (error) {
            console.error("Error recargando monedas", error);
            setMensaje("No se pudo recargar monedas.");
        }
    };


    const obtenerColorBoton = (tipo) => {
        switch (tipo) {
            case "BASICO":
                return "bg-red-500 hover:bg-red-600";

            case "ESTANDAR":
                return "bg-blue-500 hover:bg-blue-600";

            case "PREMIUM":
                return "bg-purple-600 hover:bg-purple-700";

            default:
                return "bg-red-500 hover:bg-red-600";
        }
    };

    return (
        <div>
            <div className="mb-8">
                <h2 className="text-3xl font-black text-slate-800">
                    Tienda de sobres
                </h2>

                <p className="text-slate-500 mt-2">
                    Compra sobres para conseguir nuevas cartas Pokémon.
                </p>
            </div>

            <div className="bg-white rounded-3xl border border-red-100 shadow-md p-6 mb-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                        <p className="text-sm font-bold text-slate-500">
                            Saldo actual
                        </p>

                        <p className="text-2xl font-black text-yellow-600">
                            {monedas !== null ? monedas : "—"} monedas
                        </p>

                        {ultimaCompra && (
                            <div className="mt-4 rounded-2xl bg-green-50 border border-green-100 p-4 text-sm font-bold text-green-700">
                                Última compra: {ultimaCompra.nombre} —{" "}
                                {ultimaCompra.cartas} cartas. Saldo restante:{" "}
                                {ultimaCompra.monedasRestantes} monedas.
                            </div>
                        )}
                    </div>

                    <div className="flex gap-3 flex-wrap">
                        {[100, 500, 1000, 5000].map((cantidad) => (
                            <button
                                key={cantidad}
                                onClick={() => recargar(cantidad)}
                                className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-700 hover:bg-yellow-200 transition"
                            >
                                +{cantidad}
                            </button>
                        ))}
                    </div>
                </div>

                {mensaje && (
                    <p className="mt-4 text-sm font-bold text-slate-600">
                        {mensaje}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sobres.map((sobre) => (
                    <div
                        key={sobre.tipo}
                        className="bg-white rounded-3xl shadow-lg border border-red-100 p-6 hover:-translate-y-1 hover:shadow-xl transition"
                    >
                        <div className="h-64 flex items-center justify-center mb-2 relative overflow-hidden">
                            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full hover:translate-x-full" />

                            <img
                                src={sobre.imagen}
                                alt={sobre.nombre}
                                className="
                                    h-64
                                    object-contain
                                    drop-shadow-[0_20px_25px_rgba(0,0,0,0.35)]
                                    hover:scale-110
                                    hover:-translate-y-3
                                    transition-all
                                    duration-300

                                "
                            />
                        </div>

                        <h3 className="text-2xl font-black text-slate-800">
                            {sobre.nombre}
                        </h3>

                        <p className="text-slate-500 mt-2 min-h-12">
                            {sobre.descripcion}
                        </p>

                        <div className="flex justify-center gap-8 mt-6 mb-2 text-base font-bold text-slate-700">
                            <span>🎴 {sobre.cartas} cartas</span>
                            <span>🪙 {sobre.precio} monedas</span>
                        </div>

                        <button
                           onClick={() => {
                               setErrorCompra("");
                               setSobrePendiente(sobre);
                           }}
                            disabled={sobreComprando !== null}
                            className={`mt-6 w-full rounded-2xl py-3 text-white font-bold transition disabled:opacity-50 ${obtenerColorBoton(sobre.tipo)}`}
                        >
                            {sobreComprando === sobre.tipo
                                ? "Comprando..."
                                : "Comprar sobre"}
                        </button>
                    </div>
                ))}
            </div>

            {sobrePendiente && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6">
                        <h3 className="text-2xl font-black text-slate-800">
                            Confirmar compra
                        </h3>

                        <p className="text-slate-600 mt-3">
                            Vas a comprar{" "}
                            <strong>{sobrePendiente.nombre}</strong> por{" "}
                            <strong>{sobrePendiente.precio} monedas</strong>.
                        </p>

                        <p className="text-sm text-slate-500 mt-2">
                            Este sobre contiene {sobrePendiente.cartas} cartas
                            Pokémon.
                        </p>

                        {errorCompra && (
                            <div className="mt-4 rounded-2xl bg-red-50 border border-red-200 p-3">
                                <p className="text-sm font-bold text-red-600">
                                    {errorCompra}
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setSobrePendiente(null)}
                                disabled={sobreComprando !== null}
                                className="flex-1 rounded-2xl bg-slate-100 py-3 font-bold text-slate-600 hover:bg-slate-200 transition disabled:opacity-50"
                            >
                                Cancelar
                            </button>

                            <button
                                onClick={() => comprarSobre(sobrePendiente)}
                                disabled={sobreComprando !== null}
                                className="flex-1 rounded-2xl bg-red-500 py-3 font-bold text-white hover:bg-red-600 transition disabled:opacity-50"
                            >
                                {sobreComprando ? "Comprando..." : "Confirmar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {mostrarApertura && (
                <PackOpeningModal
                    cartas={cartasObtenidas}
                    onClose={() => {
                        setMostrarApertura(false);
                        setPaginaActual("coleccion");
                    }}
                />
            )}
        </div>
    );
}

export default TiendaPage;