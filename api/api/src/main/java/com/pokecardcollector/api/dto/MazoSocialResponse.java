package com.pokecardcollector.api.dto;

import com.pokecardcollector.api.model.TipoVoto;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class MazoSocialResponse {

    private Long mazoId;

    private String nombreUsuario;

    private long likes;

    private long dislikes;

    private List<MazoCartaResponse> cartas;

    private TipoVoto miVoto;
}