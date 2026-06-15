package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.dto.AuthResponse;
import com.pokecardcollector.api.dto.LoginRequest;
import com.pokecardcollector.api.dto.RegistroRequest;
import com.pokecardcollector.api.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse registrar(@Valid @RequestBody RegistroRequest request) {
        return authService.registrar(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }
}