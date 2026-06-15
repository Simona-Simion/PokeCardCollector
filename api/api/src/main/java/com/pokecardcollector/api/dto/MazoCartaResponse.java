package com.pokecardcollector.api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class MazoCartaResponse {

    private Integer posicion;

    private PokemonResponse pokemon;
}