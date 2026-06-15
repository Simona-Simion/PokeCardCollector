import { useState } from "react";

function PokemonCollectionCard({ item, onClick }) {
    const pokemon = item.pokemon;
    const noObtenido = !item.obtenido;
    const [rotacion, setRotacion] = useState({ x: 0, y: 0 });
    const esHolografica = (rareza) =>
        ["Rara", "Épica", "Legendaria"].includes(rareza);

    const obtenerClaseRareza = (rareza) => {
        switch (rareza) {
            case "Rara":
                return "ring-2 ring-blue-300";
            case "Épica":
                return "ring-2 ring-purple-400";
            case "Legendaria":
                return "ring-2 ring-yellow-400";
            default:
                return "";
        }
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

    const obtenerFondoTipo = (tipo) => {
        const fondos = {
            grass: "from-green-100 to-lime-100",
            poison: "from-purple-100 to-fuchsia-100",
            fire: "from-red-100 to-orange-100",
            water: "from-blue-100 to-cyan-100",
            electric: "from-yellow-100 to-amber-100",
            psychic: "from-pink-100 to-purple-100",
            ice: "from-cyan-100 to-sky-100",
            dragon: "from-indigo-100 to-purple-100",
            normal: "from-slate-100 to-stone-100",
        };

        return fondos[tipo] || "from-red-50 to-yellow-50";
    };


    const manejarMovimiento = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centroX = rect.width / 2;
        const centroY = rect.height / 2;

        const rotarY = ((x - centroX) / centroX) * 8;
        const rotarX = -((y - centroY) / centroY) * 8;

        setRotacion({ x: rotarX, y: rotarY });
    };

    const reiniciarRotacion = () => {
        setRotacion({ x: 0, y: 0 });
    };

    return (
        <div
            onMouseMove={manejarMovimiento}
            onMouseLeave={reiniciarRotacion}
            style={{
                transform: `perspective(900px) rotateX(${rotacion.x}deg) rotateY(${rotacion.y}deg)`,
            }}
            onClick={onClick}
            className={`relative overflow-hidden bg-white rounded-3xl shadow-lg border p-5  hover:shadow-xl transition cursor-pointer ${
                noObtenido ? "border-slate-200 opacity-80" : "border-red-100"
            } ${
                item.obtenido && esHolografica(pokemon.rareza)
                    ? "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700"
                    : ""
            }`}
        >
      <div className={`bg-gradient-to-br ${obtenerFondoTipo(
                pokemon.tipos?.[0]
                )} rounded-2xl p-4 mb-4 relative overflow-hidden ${
                    item.obtenido ? obtenerClaseRareza(pokemon.rareza) : ""
                    }`}
            >
                 {item.obtenido && esHolografica(pokemon.rareza) && (
                     <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent opacity-60 pointer-events-none" />
                 )}

                <img
                    src={pokemon.imagen}
                    alt={pokemon.nombre}
                    className={`w-full h-36 object-contain ${
                        noObtenido
                            ? "grayscale brightness-0 opacity-60"
                            : ""
                    }`}
                />
            </div>

            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold text-red-500">
                    {pokemon.numeroPokedex}
                </p>

                <span className="text-xs font-bold bg-red-50 text-red-500 px-3 py-1 rounded-full">
                    {pokemon.rareza}
                </span>
            </div>

            <h3 className="text-2xl font-black text-slate-800 capitalize mt-2">
                {noObtenido ? "???" : pokemon.nombre}
            </h3>

            <div className="flex gap-2 mt-2 flex-wrap">
                {pokemon.tipos?.map((tipo) => (
                    <span
                        key={tipo}
                        className="text-xs font-bold bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full"
                    >
                        {noObtenido ? "?" : traducirTipo(tipo)}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between mt-4 text-sm">
                <span
                    className={
                        item.obtenido
                            ? "text-green-600 font-bold"
                            : "text-slate-500 font-bold"
                    }
                >
                    {item.obtenido ? "Obtenido" : "No obtenido"}
                </span>

                <span className="text-slate-500">
                    {item.obtenido ? `x${item.cantidad}` : "x0"}
                </span>
            </div>
      </div>
    );
}

export default PokemonCollectionCard;