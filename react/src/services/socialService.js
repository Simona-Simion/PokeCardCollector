

import api from "./api";

export const obtenerMazosSociales = async (orden = "likes") => {
    const response = await api.get(`/mazo/social?orden=${orden}`);
    return response.data;
};

export const votarMazo = async (mazoId, tipo) => {
    const response = await api.post(`/votos/${mazoId}?tipo=${tipo}`);
    return response.data;
};