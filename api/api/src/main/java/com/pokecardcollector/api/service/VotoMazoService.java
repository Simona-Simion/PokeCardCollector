package com.pokecardcollector.api.service;

import com.pokecardcollector.api.model.*;
import com.pokecardcollector.api.repository.MazoRepository;

import com.pokecardcollector.api.repository.VotoMazoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class VotoMazoService {

    private final VotoMazoRepository votoMazoRepository;
    private final MazoRepository mazoRepository;


    public void votarMazo(Long mazoId, TipoVoto tipoVoto, Usuario usuario) {


        Mazo mazo = mazoRepository.findById(mazoId)
                .orElseThrow(() -> new RuntimeException("Mazo no encontrado"));

        if (!mazo.isPublico()) {
            throw new RuntimeException("No puedes votar un mazo privado");
        }

        // No permitir votar tu propio mazo
        if (mazo.getUsuario().getId().equals(usuario.getId())) {
            throw new RuntimeException("No puedes votar tu propio mazo");
        }

        VotoMazo votoExistente = votoMazoRepository
                .findByUsuarioAndMazo(usuario, mazo)
                .orElse(null);

        // Si pulsa el mismo voto otra vez -> eliminar voto
        if (votoExistente != null && votoExistente.getTipo() == tipoVoto) {
            votoMazoRepository.delete(votoExistente);
            return;
        }

        // Si ya existe pero diferente -> cambiar voto
        if (votoExistente != null) {
            votoExistente.setTipo(tipoVoto);
            votoExistente.setFecha(LocalDateTime.now());

            votoMazoRepository.save(votoExistente);
            return;
        }

        // Crear nuevo voto
        VotoMazo nuevoVoto = VotoMazo.builder()
                .usuario(usuario)
                .mazo(mazo)
                .tipo(tipoVoto)
                .fecha(LocalDateTime.now())
                .build();

        votoMazoRepository.save(nuevoVoto);
    }
}