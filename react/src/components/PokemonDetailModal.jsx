const tipoGradientes = {
    grass: "from-green-100 to-lime-100",
    poison: "from-purple-100 to-fuchsia-100",
    fire: "from-red-100 to-orange-100",
    water: "from-blue-100 to-cyan-100",
    electric: "from-yellow-100 to-amber-100",
    psychic: "from-pink-100 to-purple-100",
    ice: "from-cyan-100 to-sky-100",
    dragon: "from-indigo-100 to-purple-100",
    dark: "from-slate-200 to-slate-400",
    fairy: "from-pink-100 to-rose-100",
    normal: "from-slate-100 to-stone-100",
    fighting: "from-orange-100 to-red-100",
    flying: "from-sky-100 to-indigo-100",
    ground: "from-yellow-100 to-orange-100",
    rock: "from-stone-200 to-yellow-100",
    bug: "from-lime-100 to-green-100",
    ghost: "from-violet-100 to-purple-100",
    steel: "from-slate-200 to-gray-100",
};

const traducirTipo = (tipo) => {
    const tipos = {
        grass: "Planta",
        poison: "Veneno",
        fire: "Fuego",
        water: "Agua",
        electric: "Eléctrico",
        psychic: "Psíquico",
        ice: "Hielo",
        dragon: "Dragón",
        dark: "Siniestro",
        fairy: "Hada",
        normal: "Normal",
        fighting: "Lucha",
        flying: "Volador",
        ground: "Tierra",
        rock: "Roca",
        bug: "Bicho",
        ghost: "Fantasma",
        steel: "Acero",
    };

    return tipos[tipo] || tipo;
};

function StatBar({ label, value }) {
    const porcentaje = Math.min((value / 255) * 100, 100);

    return (
        <div>
            <div className="flex justify-between text-sm font-bold mb-1">
                <span className="text-slate-600">{label}</span>
                <span className="text-slate-800">{value}</span>
            </div>

            <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-red-500 rounded-full transition-all duration-700"
                    style={{ width: `${porcentaje}%` }}
                />
            </div>
        </div>
    );
}

function PokemonDetailModal({ pokemon, onClose }) {
    if (!pokemon) return null;

    const tipoPrincipal = pokemon.tipos?.[0];
    const fondo = tipoGradientes[tipoPrincipal] || "from-red-50 to-yellow-50";

    return (
        <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50"
            onClick={onClose}
        >
            <div
                className={`bg-gradient-to-br ${fondo} rounded-3xl shadow-2xl max-w-3xl w-full p-6 relative max-h-[90vh] overflow-y-auto`}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-500 hover:text-red-500 font-bold"
                >
                    ✕
                </button>

                <div className="flex flex-col md:flex-row gap-6">
                    <img
                        src={pokemon.imagen}
                        alt={pokemon.nombre}
                        className="w-full md:w-48 h-48 object-contain bg-white/70 rounded-2xl p-4 shadow"
                    />

                    <div>
                        <p className="text-sm font-bold text-red-500">
                            {pokemon.numeroPokedex}
                        </p>

                        <h2 className="text-3xl font-black capitalize text-slate-800">
                            {pokemon.nombre}
                        </h2>

                        <div className="flex gap-2 mt-3 flex-wrap">
                            {pokemon.tipos?.map((tipo) => (
                                <span
                                    key={tipo}
                                    className="text-xs font-bold bg-white/70 text-slate-700 px-3 py-1 rounded-full"
                                >
                                    {traducirTipo(tipo)}
                                </span>
                            ))}
                        </div>

                        <p className="text-slate-700 mt-4">
                            {pokemon.descripcion}
                        </p>
                    </div>
                </div>

                <div className="bg-white/80 rounded-3xl p-5 mt-6 shadow-sm">
                    <h3 className="text-lg font-black text-slate-800 mb-4">
                        Estadísticas
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <StatBar label="HP" value={pokemon.hp} />
                        <StatBar label="Ataque" value={pokemon.ataque} />
                        <StatBar label="Defensa" value={pokemon.defensa} />
                        <StatBar label="Velocidad" value={pokemon.velocidad} />
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-sm">
                    <p><strong>Altura:</strong> {pokemon.altura}</p>
                    <p><strong>Peso:</strong> {pokemon.peso}</p>
                    <p><strong>Exp:</strong> {pokemon.experienciaBase}</p>
                    <p><strong>Rareza:</strong> {pokemon.rareza}</p>
                </div>

                <div className="mt-6">
                    <h3 className="text-lg font-bold text-slate-800 mb-2">
                        Movimientos
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {pokemon.movimientos?.length > 0 ? (
                            pokemon.movimientos.map((movimiento) => (
                                <span
                                    key={movimiento}
                                    className="text-xs font-semibold bg-white/80 text-slate-600 px-3 py-1 rounded-full"
                                >
                                    {movimiento}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">
                                No hay movimientos registrados.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PokemonDetailModal;