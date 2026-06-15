package com.pokecardcollector.api.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {

    private String token;
    private Long usuarioId;
    private String nombreUsuario;
    private String email;
    private Integer monedas;
}