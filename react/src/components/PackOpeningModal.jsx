import { useState } from "react";

function PackOpeningModal({ cartas, onClose }) {
    const [indiceActual, setIndiceActual] = useState(0);
    const [revelada, setRevelada] = useState(false);

    if (!cartas || cartas.length === 0) return null;

    const cartaActual = cartas[indiceActual];
    const esUltima = indiceActual === cartas.length - 1;
    const progreso = ((indiceActual + 1) / cartas.length) * 100;

    const siguiente = () => {
        if (!revelada) {
            setRevelada(true);
            return;
        }

        if (esUltima) {
            onClose();
        } else {
            setIndiceActual(indiceActual + 1);
            setRevelada(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6 z-50">
            <div className="relative max-w-md w-full rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 p-6 text-center shadow-2xl border border-white/10 overflow-hidden">
                <div className="absolute -top-24 -left-24 w-56 h-56 bg-red-500/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-yellow-400/20 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <p className="text-xs font-black tracking-[0.25em] text-yellow-300 uppercase mb-2">
                        Apertura de sobre
                    </p>

                    <p className="text-sm font-bold text-white mb-4">
                        Carta {indiceActual + 1} de {cartas.length}
                    </p>

                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-6">
                        <div
                            className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-red-500 transition-all duration-500"
                            style={{ width: `${progreso}%` }}
                        />
                    </div>

                    <div
                        onClick={siguiente}
                        className="relative w-64 h-80 mx-auto rounded-[2rem] cursor-pointer transition-all duration-300 hover:scale-105"
                    >
                        {!revelada ? (
                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-red-500 via-orange-500 to-yellow-400 shadow-[0_25px_60px_rgba(255,80,0,0.35)] flex flex-col items-center justify-center border border-white/20">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-70" />

                                <div className="relative z-10 w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-5 shadow-inner">
                                    <span className="text-5xl">🎴</span>
                                </div>

                                <p className="relative z-10 text-white text-xl font-black">
                                    Toca para revelar
                                </p>

                                <p className="relative z-10 text-white/70 text-xs mt-2 font-bold">
                                    Carta misteriosa
                                </p>
                            </div>
                        ) : (
                            <div className="absolute inset-0 bg-white rounded-[2rem] p-5 flex flex-col items-center justify-center animate-[pop_0.4s_ease] shadow-[0_25px_60px_rgba(255,255,255,0.25)] border-4 border-yellow-300">
                                <p className="text-xs font-black text-red-500 mb-2">
                                    {cartaActual.numeroPokedex}
                                </p>

                                <img
                                    src={cartaActual.imagen}
                                    alt={cartaActual.nombre}
                                    className="w-40 h-40 object-contain drop-shadow-xl"
                                />

                                <h3 className="text-2xl font-black capitalize text-slate-800 mt-4">
                                    {cartaActual.nombre}
                                </h3>

                                <p className="text-sm font-black text-yellow-600 mt-1">
                                    {cartaActual.rareza}
                                </p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={siguiente}
                        className="mt-7 w-full rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 py-3 text-white font-black hover:from-red-600 hover:to-orange-600 transition shadow-lg"
                    >
                        {!revelada
                            ? "Revelar carta"
                            : esUltima
                            ? "Terminar apertura"
                            : "Siguiente carta"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PackOpeningModal;