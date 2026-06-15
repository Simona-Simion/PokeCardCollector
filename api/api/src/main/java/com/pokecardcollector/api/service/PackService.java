package com.pokecardcollector.api.service;

import com.pokecardcollector.api.dto.PackResponse;
import com.pokecardcollector.api.dto.PokemonResponse;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class PackService {

    private final UsuarioRepository usuarioRepository;
    private final ColeccionService coleccionService;
    private final PokemonService pokemonService;

    private final Random random = new Random();

    public PackResponse comprarSobre(Usuario usuario, String tipo) {

        int precio = obtenerPrecio(tipo);
        int cantidadCartas = obtenerCantidadCartas(tipo);

        if (usuario.getMonedas() < precio) {
            throw new RuntimeException("No tiene las monedas suficientes");
        }

        usuario.setMonedas(usuario.getMonedas() - precio);
        usuarioRepository.save(usuario);

        List<PokemonResponse> cartasObtenidas = new ArrayList<>();

        for (int i = 0; i < cantidadCartas; i++) {
            int pokemonId = random.nextInt(151) + 1;

            coleccionService.agregarPokemonAUsuario(usuario, pokemonId);

            PokemonResponse pokemon = pokemonService.obtenerPokemon(pokemonId);
            cartasObtenidas.add(pokemon);
        }

        return PackResponse.builder()
                .monedasRestantes(usuario.getMonedas())
                .cartas(cartasObtenidas)
                .build();
    }

    private int obtenerPrecio(String tipo) {
        return switch (tipo.toUpperCase()) {
            case "BASICO" -> 50;
            case "ESTANDAR" -> 100;
            case "PREMIUM" -> 200;
            default -> throw new RuntimeException("El tipo de sobre no es válido");
        };
    }

    private int obtenerCantidadCartas(String tipo) {
        return switch (tipo.toUpperCase()) {
            case "BASICO" -> 5;
            case "ESTANDAR" -> 10;
            case "PREMIUM" -> 15;
            default -> throw new RuntimeException("El tipo de sobre no es válido");
        };
    }
}