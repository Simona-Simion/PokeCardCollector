package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.model.Usuario;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/me")
    public String usuarioActual(@AuthenticationPrincipal Usuario usuario) {
        return "Usuario autenticado: " + usuario.getEmail();
    }
}