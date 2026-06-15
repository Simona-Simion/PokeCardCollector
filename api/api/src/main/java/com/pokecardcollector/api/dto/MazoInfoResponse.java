package com.pokecardcollector.api.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class MazoInfoResponse {

    private Long mazoId;
    private boolean publico;
}
