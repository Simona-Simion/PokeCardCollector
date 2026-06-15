package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.dto.ColeccionPokemonProgressResponse;
import com.pokecardcollector.api.dto.ColeccionPokemonResponse;
import com.pokecardcollector.api.dto.PokedexItemResponse;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.service.ColeccionService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/collection")
@RequiredArgsConstructor
public class ColeccionController {

    private final ColeccionService coleccionService;

    @GetMapping
    public List<ColeccionPokemonResponse> obtenerColeccion(
            @AuthenticationPrincipal Usuario usuario
    ) {
        return coleccionService.obtenerColeccion(usuario);
    }

    @GetMapping("/pokedex")
    public List<PokedexItemResponse> obtenerPokedex(
            @AuthenticationPrincipal Usuario usuario
    ) {
        return coleccionService.obtenerPokedex(usuario);
    }

    @GetMapping("/progress")
    public ColeccionPokemonProgressResponse obtenerProgresoColeccion(
            @AuthenticationPrincipal Usuario usuario
    ) {
        return coleccionService.obtenerProgresoColeccion(usuario);
    }
}