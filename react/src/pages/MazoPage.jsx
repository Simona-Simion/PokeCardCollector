import { useEffect, useState } from "react";

import { obtenerPokedex } from "../services/collectionService";
import {
    obtenerMazo,
    guardarCartaEnMazo,
    eliminarCartaDelMazo,
    limpiarMazo,
    obtenerInfoMazo,
    cambiarVisibilidadMazo,
    moverCartaEnMazo,
} from "../services/mazoService";

import { DndContext, DragOverlay, useDraggable, useDroppable } from "@dnd-kit/core";

function PokemonInventarioDraggable({
    item,
    usadas,
    disponibles,
    sinDisponibles,
    onClick,
}) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: `pokemon-${item.pokemon.id}`,
        data: { pokemon: item.pokemon },
        disabled: sinDisponibles,
    });

    const style = transform
        ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
        : undefined;

    return (
        <button
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            onClick={onClick}
            disabled={sinDisponibles}
            className={`w-full flex items-center gap-3 rounded-2xl p-3 transition text-left ${
                sinDisponibles
                    ? "bg-slate-100 opacity-50 cursor-not-allowed"
                    : "bg-slate-50 hover:bg-red-50 cursor-grab active:cursor-grabbing"
            }`}
        >
            <img
                src={item.pokemon.imagen}
                alt={item.pokemon.nombre}
                className="w-12 h-12 object-contain"
            />

            <div className="flex-1">
                <p className="font-bold capitalize text-slate-800">
                    {item.pokemon.nombre}
                </p>

                <p className="text-xs text-slate-500">
                    Disponibles: {disponibles} / {item.cantidad}
                </p>

                {usadas > 0 && (
                    <p className="text-xs font-bold text-red-500 mt-1">
                        En mazo: {usadas}
                    </p>
                )}
            </div>
        </button>
    );
}

function SlotMazoDroppable({ posicion, children }) {
    const { setNodeRef, isOver } = useDroppable({
        id: `slot-${posicion}`,
        data: { posicion },
    });

    return (
        <div
            ref={setNodeRef}
            className={`min-h-40 rounded-3xl border-2 border-dashed p-3 flex flex-col items-center justify-center transition ${
                isOver
                    ? "border-red-400 bg-red-100"
                    : "border-red-100 bg-red-50/40"
            }`}
        >
            {children}
        </div>
    );
}


function CartaMazoDraggable({ carta, posicion, onEliminar }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: `slot-carta-${posicion}`,
        data: {
            tipo: "slot",
            posicionOrigen: posicion,
            pokemon: carta.pokemon,
        },
    });

    const style = transform
        ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
        : undefined;

    return (
        <div className="flex flex-col items-center">
            <div
                ref={setNodeRef}
                style={style}
                {...listeners}
                {...attributes}
                className="flex flex-col items-center cursor-grab active:cursor-grabbing"
            >
                <img
                    src={carta.pokemon.imagen}
                    alt={carta.pokemon.nombre}
                    className="w-20 h-20 object-contain"
                />

                <p className="font-black capitalize text-slate-800 mt-2">
                    {carta.pokemon.nombre}
                </p>
            </div>

            <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                    e.stopPropagation();
                    onEliminar(posicion);
                }}
                className="mt-3 rounded-full bg-red-500 px-4 py-2 text-xs font-bold text-white hover:bg-red-600 transition"
            >
                Quitar
            </button>
        </div>
    );
}

function MazoPage() {
    const [coleccion, setColeccion] = useState([]);
    const [mazo, setMazo] = useState([]);
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(true);
    const [mazoPublico, setMazoPublico] = useState(false);
    const [pokemonArrastrando, setPokemonArrastrando] = useState(null);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [datosColeccion, datosMazo, infoMazo] = await Promise.all([
                obtenerPokedex(),
                obtenerMazo().catch(() => []),
                obtenerInfoMazo().catch(() => null),
            ]);

            setColeccion(datosColeccion.filter((item) => item.obtenido));
            setMazo(datosMazo);

            if (infoMazo) {
                setMazoPublico(infoMazo.publico);
            }

        } catch (error) {
            console.error("Error cargando mazo", error);
            setMensaje("No se pudo cargar el mazo.");
        } finally {
            setCargando(false);
        }
    };

    const cambiarVisibilidad = async () => {
        try {
            setMensaje("");

            const info = await cambiarVisibilidadMazo();

            setMazoPublico(info.publico);

            if (info.publico) {
                setMensaje("Mazo publicado correctamente.");
            } else {
                setMensaje("Mazo marcado como privado.");
            }
        } catch (error) {
            console.error("Error completo:", error);
                    console.error("Respuesta backend:", error.response?.data);
                    console.error("Status:", error.response?.status);

                    setMensaje(
                        error.response?.data?.message ||
                        error.response?.data ||
                        "No se pudo cambiar la visibilidad del mazo."
                    );
        }
    };

    const obtenerCartaPorPosicion = (posicion) => {
        return mazo.find((carta) => carta.posicion === posicion);
    };

    const primeraPosicionLibre = () => {
        for (let i = 1; i <= 6; i++) {
            if (!obtenerCartaPorPosicion(i)) return i;
        }
        return null;
    };

    const agregarAlMazo = async (pokemon) => {
        const posicion = primeraPosicionLibre();

        if (!posicion) {
            setMensaje("El mazo ya tiene 6 cartas.");
            return;
        }

        try {
            await guardarCartaEnMazo(pokemon.id, posicion);
            await cargarDatos();
            setMensaje(`${pokemon.nombre} añadido al mazo.`);
        } catch (error) {
            console.error("Error añadiendo al mazo", error);
            setMensaje("No se pudo añadir la carta al mazo.");
        }
    };

    const eliminarDeMazo = async (posicion) => {
        try {
            await eliminarCartaDelMazo(posicion);
            await cargarDatos();
            setMensaje("Carta eliminada del mazo.");
        } catch (error) {
            console.error("Error eliminando carta", error);
            setMensaje("No se pudo eliminar la carta.");
        }
    };

    const limpiar = async () => {
        try {
            await limpiarMazo();
            await cargarDatos();
            setMensaje("Mazo limpiado correctamente.");
        } catch (error) {
            console.error("Error limpiando mazo", error);
            setMensaje("No se pudo limpiar el mazo.");
        }
    };

    const manejarDragEnd = async (event) => {
        const { active, over } = event;

        if (!over) return;

        const posicionDestino = over.data.current?.posicion;
        if (!posicionDestino) return;

        const tipo = active.data.current?.tipo;
        const pokemon = active.data.current?.pokemon;

        try {
            if (tipo === "slot") {
                const posicionOrigen = active.data.current?.posicionOrigen;

                await moverCartaEnMazo(posicionOrigen, posicionDestino);
                await cargarDatos();
                setMensaje(`Carta movida al slot ${posicionDestino}.`);
                return;
            }

            if (pokemon) {
                await guardarCartaEnMazo(pokemon.id, posicionDestino);
                await cargarDatos();
                setMensaje(`${pokemon.nombre} añadido al slot ${posicionDestino}.`);
            }
        } catch (error) {
            console.error("Error usando drag and drop", error);
            setMensaje("No se pudo mover la carta.");
        }
    };

    if (cargando) {
        return <p className="text-slate-500">Cargando mazo...</p>;
    }

    const cartasEnMazo = mazo.length;

    const contarUsadasEnMazo = (pokemonId) => {
        return mazo.filter((carta) => carta.pokemon.id === pokemonId).length;
    };

    return (
        <DndContext
            onDragStart={(event) => {
                setPokemonArrastrando(event.active.data.current?.pokemon || null);
            }}
            onDragEnd={(event) => {
                manejarDragEnd(event);
                setPokemonArrastrando(null);
            }}
            onDragCancel={() => setPokemonArrastrando(null)}
        >
            <div>
                <h2 className="text-3xl font-black text-slate-800">
                    Mazo de batalla
                </h2>

                <p className="text-slate-500 mt-2 mb-6">
                    Arrastra Pokémon desde el inventario o mueve cartas entre slots para organizar tu mazo.
                </p>

                {mensaje && (
                    <p className="mb-6 text-sm font-bold text-slate-600">
                        {mensaje}
                    </p>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <section className="lg:col-span-1 bg-white rounded-3xl border border-red-100 shadow-md p-5">
                        <h3 className="text-xl font-black text-slate-800 mb-4">
                            Inventario
                        </h3>

                        <div className="space-y-3 max-h-[650px] overflow-y-auto pr-2">
                            {coleccion.map((item) => {
                                const usadas = contarUsadasEnMazo(
                                    item.pokemon.id
                                );
                                const disponibles = item.cantidad - usadas;
                                const sinDisponibles = disponibles <= 0;

                                return (
                                    <PokemonInventarioDraggable
                                        key={item.pokemon.id}
                                        item={item}
                                        usadas={usadas}
                                        disponibles={disponibles}
                                        sinDisponibles={sinDisponibles}
                                        onClick={() =>
                                            agregarAlMazo(item.pokemon)
                                        }
                                    />
                                );
                            })}
                        </div>
                    </section>

                    <section className="lg:col-span-2 bg-white rounded-3xl border border-red-100 shadow-md p-5 self-start">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                            <div>
                                <h3 className="text-xl font-black text-slate-800">
                                    Mazo actual
                                </h3>
                                <p className="text-sm font-bold text-slate-500">
                                    {cartasEnMazo} / 6 cartas seleccionadas
                                </p>
                            </div>

                            <div className="flex gap-3 flex-wrap">
                                <button
                                    onClick={limpiar}
                                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 transition"
                                >
                                    Limpiar mazo
                                </button>

                                <button
                                    onClick={cambiarVisibilidad}
                                    className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                                        mazoPublico
                                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    {mazoPublico ? "Público" : "Privado"}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                            {[1, 2, 3, 4, 5, 6].map((posicion) => {
                                const carta =
                                    obtenerCartaPorPosicion(posicion);

                                return (
                                    <SlotMazoDroppable
                                        key={posicion}
                                        posicion={posicion}
                                    >
                                        <p className="text-xs font-black text-red-400 mb-2">
                                            Slot {posicion}
                                        </p>

                                        {carta ? (
                                            <>
                                                <CartaMazoDraggable
                                                    carta={carta}
                                                    posicion={posicion}
                                                    onEliminar={eliminarDeMazo}
                                                />
                                            </>
                                        ) : (
                                            <p className="text-sm font-bold text-slate-400">
                                                Vacío
                                            </p>
                                        )}
                                    </SlotMazoDroppable>
                                );
                            })}
                        </div>
                    </section>
                </div>
            </div>

            <DragOverlay>
                {pokemonArrastrando ? (
                    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl border border-red-100">
                        <img
                            src={pokemonArrastrando.imagen}
                            alt={pokemonArrastrando.nombre}
                            className="w-12 h-12 object-contain"
                        />
                        <p className="font-bold capitalize text-slate-800">
                            {pokemonArrastrando.nombre}
                        </p>
                    </div>
                ) : null}
            </DragOverlay>

        </DndContext>
    );
}

export default MazoPage;