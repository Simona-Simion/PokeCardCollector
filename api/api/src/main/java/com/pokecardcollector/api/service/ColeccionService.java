package com.pokecardcollector.api.service;

import com.pokecardcollector.api.dto.ColeccionPokemonProgressResponse;
import com.pokecardcollector.api.dto.ColeccionPokemonResponse;
import com.pokecardcollector.api.dto.PokedexItemResponse;
import com.pokecardcollector.api.dto.PokemonResponse;
import com.pokecardcollector.api.model.ColeccionPokemon;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.repository.ColeccionPokemonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ColeccionService {

    private final ColeccionPokemonRepository coleccionPokemonRepository;
    private  final PokemonService pokemonService;

    public void agregarPokemonAUsuario(Usuario usuario, Integer pokemonId) {

        ColeccionPokemon carta = coleccionPokemonRepository
                .findByUsuarioAndPokemonId(usuario, pokemonId)
                .orElse(null);

        if (carta == null) {
            carta = ColeccionPokemon.builder()
                    .usuario(usuario)
                    .pokemonId(pokemonId)
                    .cantidad(1)
                    .build();
        } else {
            carta.setCantidad(carta.getCantidad() + 1);
        }

        coleccionPokemonRepository.save(carta);
    }


    public List<ColeccionPokemonResponse> obtenerColeccion(Usuario usuario) {

        return coleccionPokemonRepository.findByUsuario(usuario)
                .stream()
                .map(carta -> {
                    PokemonResponse pokemon = pokemonService.obtenerPokemon(carta.getPokemonId());

                    return ColeccionPokemonResponse.builder()
                            .pokemon(pokemon)
                            .cantidad(carta.getCantidad())
                            .build();
                })
                .toList();
    }


    public List<PokedexItemResponse> obtenerPokedex(Usuario usuario) {

        List<PokedexItemResponse> pokedex = new ArrayList<>();

        for (int pokemonId = 1; pokemonId <= 151; pokemonId++) {

            PokemonResponse pokemon = pokemonService.obtenerPokemon(pokemonId);

            ColeccionPokemon coleccionPokemon = coleccionPokemonRepository
                    .findByUsuarioAndPokemonId(usuario, pokemonId)
                    .orElse(null);

            boolean obtenido = coleccionPokemon != null;

            int cantidad = obtenido
                    ? coleccionPokemon.getCantidad()
                    : 0;

            pokedex.add(
                    PokedexItemResponse.builder()
                            .pokemon(pokemon)
                            .obtenido(obtenido)
                            .cantidad(cantidad)
                            .build()
            );
        }

        return pokedex;
    }

    public ColeccionPokemonProgressResponse obtenerProgresoColeccion(Usuario usuario) {

        int obtenidos = coleccionPokemonRepository.findByUsuario(usuario).size();

        int total = 151;

        double porcentaje = (obtenidos * 100.0) / total;

        return ColeccionPokemonProgressResponse.builder()
                .obtenidos(obtenidos)
                .total(total)
                .porcentaje(Math.round(porcentaje * 100.0) / 100.0)
                .build();
    }

}