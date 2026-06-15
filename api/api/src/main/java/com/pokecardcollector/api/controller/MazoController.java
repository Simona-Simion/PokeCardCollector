package com.pokecardcollector.api.controller;

import com.pokecardcollector.api.dto.GuardarCartaMazoRequest;
import com.pokecardcollector.api.dto.MazoCartaResponse;
import com.pokecardcollector.api.dto.MazoInfoResponse;
import com.pokecardcollector.api.dto.MazoSocialResponse;
import com.pokecardcollector.api.model.Mazo;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.service.MazoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import com.pokecardcollector.api.dto.MoverCartaMazoRequest;

import java.util.List;

@RestController
@RequestMapping("/api/mazo")
@RequiredArgsConstructor
public class MazoController {

    private final MazoService mazoService;

    @PostMapping("/carta")
    public String guardarCartaEnMazo(
            @AuthenticationPrincipal Usuario usuario,
            @Valid @RequestBody GuardarCartaMazoRequest request
    ) {
        mazoService.guardarCartaEnMazo(
                usuario,
                request.getPokemonId(),
                request.getPosicion()
        );

        return "Carta añadida al mazo";
    }

    @GetMapping
    public List<MazoCartaResponse> obtenerMazo(
            @AuthenticationPrincipal Usuario usuario
    ) {
        return mazoService.obtenerMazo(usuario);
    }

    @DeleteMapping
    public String limpiarMazo(
            @AuthenticationPrincipal Usuario usuario
    ) {
        mazoService.limpiarMazo(usuario);

        return "Mazo eliminado correctamente";
    }

    @DeleteMapping("/carta/{posicion}")
    public String eliminarCartaPorPosicion(
            @AuthenticationPrincipal Usuario usuario,
            @PathVariable Integer posicion
    ) {
        mazoService.eliminarCartaPorPosicion(usuario, posicion);

        return "Carta eliminada del mazo ";
    }

    @PatchMapping("/mover")
    public String moverCartaEnMazo(
            @AuthenticationPrincipal Usuario usuario,
            @RequestBody MoverCartaMazoRequest request
    ) {
        mazoService.moverCartaEnMazo(
                usuario,
                request.getPosicionOrigen(),
                request.getPosicionDestino()
        );

        return "Carta movida correctamente";
    }

    @GetMapping("/info")
    public MazoInfoResponse obtenerInfoMazo(
            @AuthenticationPrincipal Usuario usuario
    ) {
        Mazo mazo = mazoService.obtenerEntidadMazo(usuario);

        return new MazoInfoResponse(
                mazo.getId(),
                mazo.isPublico()
        );
    }

    @PatchMapping("/visibilidad")
    public MazoInfoResponse cambiarVisibilidadMazo(
            @AuthenticationPrincipal Usuario usuario
    ) {
        return mazoService.cambiarVisibilidadMazo(usuario);
    }

    @GetMapping("/social")
    public List<MazoSocialResponse> obtenerMazosSociales(
            @AuthenticationPrincipal Usuario usuario,
             @RequestParam(defaultValue = "likes") String orden
    ) {
        return mazoService.obtenerMazosPublicos(usuario, orden);
    }

    @GetMapping("/ranking")
    public List<MazoSocialResponse> obtenerRankingMazos(
            @AuthenticationPrincipal Usuario usuario

    ) {
        return mazoService.obtenerMazosPublicos(usuario, "likes");
    }
}