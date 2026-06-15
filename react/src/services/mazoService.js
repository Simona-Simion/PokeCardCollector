

import api from "./api";

export const obtenerMazo = async () => {
    const response = await api.get("/mazo");
    return response.data;
};

export const guardarCartaEnMazo = async (pokemonId, posicion) => {
    const response = await api.post("/mazo/carta", {
        pokemonId,
        posicion,
    });
    return response.data;
};

export const eliminarCartaDelMazo = async (posicion) => {
    const response = await api.delete(`/mazo/carta/${posicion}`);
    return response.data;
};

export const limpiarMazo = async () => {
    const response = await api.delete("/mazo");
    return response.data;
};

export const cambiarVisibilidadMazo = async () => {
    const response = await api.patch("/mazo/visibilidad", {});
    return response.data;
};

export const obtenerInfoMazo = async () => {
    const response = await api.get("/mazo/info");
    return response.data;
};

export const moverCartaEnMazo = async (posicionOrigen, posicionDestino) => {
    const response = await api.patch("/mazo/mover", {
        posicionOrigen,
        posicionDestino,
    });

    return response.data;
};