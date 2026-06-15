package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.dto.RecargarMonedasRequest;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.service.RecargaMonedasService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/coins")
@RequiredArgsConstructor
public class RecargaMonedasController {

    private final RecargaMonedasService recargaMonedasService;

    @PostMapping("/recharge")
    public Integer recargarMonedas(
            @AuthenticationPrincipal Usuario usuario,
            @Valid @RequestBody RecargarMonedasRequest request
    ) {

        return recargaMonedasService.recargarMonedas(
                usuario,
                request.getCantidad()
        );
    }
}