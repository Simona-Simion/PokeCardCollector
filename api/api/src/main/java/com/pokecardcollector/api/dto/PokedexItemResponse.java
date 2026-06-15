package com.pokecardcollector.api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class PokedexItemResponse {

    private PokemonResponse pokemon;

    private Boolean obtenido;

    private Integer cantidad;
}