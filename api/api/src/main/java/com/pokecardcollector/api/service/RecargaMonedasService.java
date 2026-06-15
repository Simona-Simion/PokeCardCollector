package com.pokecardcollector.api.service;

import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecargaMonedasService {

    private final UsuarioRepository usuarioRepository;

    private static final List<Integer> CANTIDADES_VALIDAS =
            List.of(100, 500, 1000, 5000);

    public Integer recargarMonedas(Usuario usuario, Integer cantidad) {

        if (!CANTIDADES_VALIDAS.contains(cantidad)) {
            throw new RuntimeException("Cantidad no válida");
        }

        usuario.setMonedas(usuario.getMonedas() + cantidad);

        usuarioRepository.save(usuario);

        return usuario.getMonedas();
    }
}