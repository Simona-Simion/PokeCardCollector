package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.dto.PokemonResponse;
import com.pokecardcollector.api.service.PokemonService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pokemon")
@RequiredArgsConstructor
public class PokemonController {

    private final PokemonService pokemonService;

    @GetMapping("/{id}")
    public PokemonResponse obtenerPokemon(@PathVariable Integer id) {
        return pokemonService.obtenerPokemon(id);
    }
}