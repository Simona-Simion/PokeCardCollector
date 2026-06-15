import { useEffect, useState } from "react";
import { obtenerPokedex } from "../services/collectionService";
import PokemonCollectionCard from "../components/PokemonCollectionCard";
import PokemonDetailModal from "../components/PokemonDetailModal";

function ColeccionPage() {
    const [pokedex, setPokedex] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [busqueda, setBusqueda] = useState("");
    const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);
    const [error, setError] = useState(null);
    const [filtroEstado, setFiltroEstado] = useState("todos");
    const [tipoSeleccionado, setTipoSeleccionado] = useState("todos");
    const [ordenarPor, setOrdenarPor] = useState("id");
    const [direccionOrden, setDireccionOrden] = useState("asc");

    useEffect(() => {
        cargarPokedex();
    }, []);

    const cargarPokedex = async () => {
        try {
            const data = await obtenerPokedex();
            setPokedex(data);
            console.log(data[0]);
        } catch (error) {
            console.error("Error cargando Pokédex", error);
            setError("No se pudo cargar la Pokédex.");
        } finally {
            setCargando(false);
        }
    };

    if (cargando) {
        return <p className="text-slate-500">Cargando Pokédex...</p>;
    }

    if (error) {
        return <p className="text-red-500 font-bold">{error}</p>;
    }

    const totalObtenidos = pokedex.filter((item) => item.obtenido).length;
    const porcentajeProgreso = (totalObtenidos / 151) * 100;

    const tiposDisponibles = [
        "todos",
        ...new Set(
            pokedex
                .flatMap((item) => item.pokemon?.tipos || [])
                .sort()
        ),
    ];

    const pokedexFiltrada = pokedex
        .filter((item) => item.pokemon)
        .filter((item) => {
            const textoBusqueda = busqueda.toLowerCase().trim();
            const esNumero = /^\d+$/.test(textoBusqueda);

            if (esNumero) {
                return item.pokemon.numeroPokedex.toString() === textoBusqueda;
            }

            return item.pokemon.nombre.toLowerCase().includes(textoBusqueda);
        })
        .filter((item) => {
            if (tipoSeleccionado === "todos") return true;
            return item.pokemon.tipos.includes(tipoSeleccionado);
        })
        .filter((item) => {
            if (filtroEstado === "obtenidos") return item.obtenido;
            if (filtroEstado === "no_obtenidos") return !item.obtenido;
            return true;
        })
        .sort((a, b) => {
            let resultado = 0;

            if (ordenarPor === "id") {
                resultado =
                    parseInt(a.pokemon.numeroPokedex.replace("#", "")) -
                    parseInt(b.pokemon.numeroPokedex.replace("#", ""));
            }

            if (ordenarPor === "nombre") {
                resultado = a.pokemon.nombre.localeCompare(b.pokemon.nombre);
            }

            if (ordenarPor === "cantidad") {
                resultado = a.cantidad - b.cantidad;
            }

            return direccionOrden === "asc" ? resultado : -resultado;
        });

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-black text-slate-800">
                    Mi colección
                </h2>
                <p className="text-slate-500 mt-2">
                    Pokédex del usuario conectado.
                </p>
            </div>

            <div className="bg-white rounded-3xl shadow-md border border-red-100 p-6 mb-8">
                <div className="mb-6">
                    <div className="flex justify-between text-sm font-bold mb-2">
                        <span className="text-red-500">
                            Progreso de colección
                        </span>
                        <span className="text-slate-600">
                            {totalObtenidos} / 151
                        </span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                        <div
                            className="bg-red-500 h-full rounded-full transition-all"
                            style={{ width: `${porcentajeProgreso}%` }}
                        />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Buscar por nombre o número..."
                        className="w-full lg:max-w-md border border-red-100 rounded-2xl px-4 py-3 shadow-sm"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />

                    <div className="flex gap-3 flex-wrap">
                        {[
                            { valor: "todos", texto: "Todos" },
                            { valor: "obtenidos", texto: "Obtenidos" },
                            { valor: "no_obtenidos", texto: "No obtenidos" },
                        ].map((filtro) => (
                            <button
                                key={filtro.valor}
                                onClick={() => setFiltroEstado(filtro.valor)}
                                className={`px-4 py-2 rounded-full font-bold text-sm ${
                                    filtroEstado === filtro.valor
                                        ? "bg-red-500 text-white"
                                        : "bg-red-50 text-red-500"
                                }`}
                            >
                                {filtro.texto}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2 flex-wrap">
                    {tiposDisponibles.map((tipo) => (
                        <button
                            key={tipo}
                            onClick={() => setTipoSeleccionado(tipo)}
                            className={`px-3 py-1 rounded-full text-sm font-bold ${
                                tipoSeleccionado === tipo
                                    ? "bg-yellow-400 text-slate-900"
                                    : "bg-yellow-100 text-yellow-700"
                            }`}
                        >
                            {tipo === "todos" ? "Todos los tipos" : tipo}
                        </button>
                    ))}
                </div>

                <div className="flex gap-3 flex-wrap mt-6">
                    <select
                        value={ordenarPor}
                        onChange={(e) => setOrdenarPor(e.target.value)}
                        className="rounded-2xl border border-red-100 px-4 py-2 text-sm font-bold text-slate-600"
                    >
                        <option value="id">Ordenar por ID</option>
                        <option value="nombre">Ordenar por nombre</option>
                        <option value="cantidad">Ordenar por cantidad</option>
                    </select>

                    <button
                        onClick={() =>
                            setDireccionOrden(direccionOrden === "asc" ? "desc" : "asc")
                        }
                        className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 transition"
                    >
                        {direccionOrden === "asc" ? "Ascendente" : "Descendente"}
                    </button>
                </div>
            </div>

            {pokedexFiltrada.length === 0 ? (
                <p className="text-slate-500">
                    No se encontraron Pokémon con esos filtros.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pokedexFiltrada.map((item) => (
                        <PokemonCollectionCard
                            key={item.pokemon.id}
                            item={item}
                            onClick={() => setPokemonSeleccionado(item.pokemon)}
                        />
                    ))}
                </div>
            )}

            <PokemonDetailModal
                pokemon={pokemonSeleccionado}
                onClose={() => setPokemonSeleccionado(null)}
            />
        </div>
    );
}

export default ColeccionPage;