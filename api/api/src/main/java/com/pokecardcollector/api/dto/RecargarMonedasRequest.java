package com.pokecardcollector.api.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RecargarMonedasRequest {

    @NotNull(message = "Introduce la cantidad")
    private Integer cantidad;
}