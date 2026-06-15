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
public class PokemonResponse {

    private Integer id;
    private String numeroPokedex;
    private String nombre;
    private String imagen;
    private List<String> tipos;
    private Integer hp;
    private Integer ataque;
    private Integer defensa;
    private Integer velocidad;
    private Double altura;
    private Double peso;
    private String descripcion;
    private List<String> movimientos;
    private Integer experienciaBase;
    private String rareza;
}