package com.pokecardcollector.api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class PackResponse {

    private Integer monedasRestantes;

    private List<PokemonResponse> cartas;
}