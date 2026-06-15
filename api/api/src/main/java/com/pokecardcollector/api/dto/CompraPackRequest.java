package com.pokecardcollector.api.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CompraPackRequest {

    @NotBlank(message = "Indica el tipo de sobre")
    private  String tipo;

}
