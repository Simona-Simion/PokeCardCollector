

import api from "./api";

let pokedexCache = null;

export const obtenerPokedex = async () => {
    if (pokedexCache) return pokedexCache;

    const response = await api.get("/collection/pokedex");
    pokedexCache = response.data;
    return response.data;
};

export const limpiarPokedexCache = () => {
    pokedexCache = null;
};

export const obtenerProgresoColeccion = async () => {
    const response = await api.get("/collection/progress");
    return response.data;
};