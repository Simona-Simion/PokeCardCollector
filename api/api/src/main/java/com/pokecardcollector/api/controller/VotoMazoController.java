package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.model.TipoVoto;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.service.VotoMazoService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/votos")
@RequiredArgsConstructor
public class VotoMazoController {

    private final VotoMazoService votoMazoService;

    @PostMapping("/{mazoId}")
    public void votarMazo(
            @PathVariable Long mazoId,
            @RequestParam TipoVoto tipo,
            @AuthenticationPrincipal Usuario usuario
    ) {
        votoMazoService.votarMazo(mazoId, tipo, usuario);

    }
}