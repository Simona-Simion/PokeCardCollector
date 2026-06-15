


import api from "./api";

export const comprarPack = async (tipo) => {
    const response = await api.post("/packs/comprar", { tipo });
    return response.data;
};

export const recargarMonedas = async (cantidad) => {
    const response = await api.post("/coins/recharge", { cantidad });
    return response.data;
};