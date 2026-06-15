package com.pokecardcollector.api.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MoverCartaMazoRequest {

    private Integer posicionOrigen;
    private Integer posicionDestino;
}
