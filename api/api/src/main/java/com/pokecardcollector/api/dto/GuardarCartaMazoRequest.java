package com.pokecardcollector.api.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GuardarCartaMazoRequest {

    @NotNull(message = "Introduce el Id del Pokémon")
    private Integer pokemonId;

    @NotNull(message = "La posición es obligatoria")
    @Min(value = 1, message = "La posición mínima es 1")
    @Max(value = 6, message = "La posición máxima es 6")
    private Integer posicion;
}