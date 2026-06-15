package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.dto.CompraPackRequest;
import com.pokecardcollector.api.dto.PackResponse;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.service.PackService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/packs")
@RequiredArgsConstructor
public class PackController {

    private final PackService packService;

    @PostMapping("/comprar")
    public PackResponse comprarSobre(
            @AuthenticationPrincipal Usuario usuario,
            @Valid @RequestBody CompraPackRequest request
    ) {
        return packService.comprarSobre(usuario, request.getTipo());
    }
}