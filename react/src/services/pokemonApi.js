

import axios from "axios";

const pokeApi = axios.create({
    baseURL: "https://pokeapi.co/api/v2"
});

export const obtenerPokemones = async () => {
    const response = await pokeApi.get("/pokemon?limit=12");

    return response.data.results;
};