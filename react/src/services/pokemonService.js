

import api from "./api";

export const obtenerPokemones = async () => {
    const response = await api.get("/pokemon");
    return response.data;
};