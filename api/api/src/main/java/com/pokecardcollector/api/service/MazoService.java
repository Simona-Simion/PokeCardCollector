package com.pokecardcollector.api.service;

import com.pokecardcollector.api.dto.MazoCartaResponse;
import com.pokecardcollector.api.dto.MazoInfoResponse;
import com.pokecardcollector.api.dto.MazoSocialResponse;
import com.pokecardcollector.api.dto.PokemonResponse;
import com.pokecardcollector.api.model.*;
import com.pokecardcollector.api.repository.ColeccionPokemonRepository;
import com.pokecardcollector.api.repository.MazoCartaRepository;
import com.pokecardcollector.api.repository.MazoRepository;
import com.pokecardcollector.api.repository.VotoMazoRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MazoService {

    private final MazoRepository mazoRepository;
    private final MazoCartaRepository mazoCartaRepository;
    private final ColeccionPokemonRepository coleccionPokemonRepository;
    private final PokemonService pokemonService;
    private final VotoMazoRepository votoMazoRepository;

    public void guardarCartaEnMazo(Usuario usuario, Integer pokemonId, Integer posicion) {

        if (posicion == null || posicion < 1 || posicion > 6) {
            throw new RuntimeException("La posición del mazo debe estar entre 1 y 6");
        }

        Mazo mazo = mazoRepository.findByUsuario(usuario)
                .orElseGet(() -> crearMazo(usuario));

        ColeccionPokemon cartaColeccion = coleccionPokemonRepository
                .findByUsuarioAndPokemonId(usuario, pokemonId)
                .orElseThrow(() -> new RuntimeException("No tienes este Pokémon en tu colección"));

        long vecesUsadoEnMazo = mazoCartaRepository.findByMazoOrderByPosicionAsc(mazo)
                .stream()
                .filter(carta -> carta.getPokemonId().equals(pokemonId))
                .count();

        if (vecesUsadoEnMazo >= cartaColeccion.getCantidad()) {
            throw new RuntimeException("No tienes copias suficientes de este Pokémon");
        }

        MazoCarta cartaEnPosicion = mazoCartaRepository
                .findByMazoAndPosicion(mazo, posicion)
                .orElse(null);

        if (cartaEnPosicion == null) {
            cartaEnPosicion = MazoCarta.builder()
                    .mazo(mazo)
                    .pokemonId(pokemonId)
                    .posicion(posicion)
                    .build();
        } else {
            cartaEnPosicion.setPokemonId(pokemonId);
        }

        mazo.setFechaActualizacion(LocalDateTime.now());

        mazoCartaRepository.save(cartaEnPosicion);
        mazoRepository.save(mazo);


    }

    private Mazo crearMazo(Usuario usuario) {
        Mazo mazo = Mazo.builder()
                .usuario(usuario)
                .fechaActualizacion(LocalDateTime.now())
                .build();

        return mazoRepository.save(mazo);
    }


    public List<MazoCartaResponse> obtenerMazo(Usuario usuario) {

        Mazo mazo = mazoRepository.findByUsuario(usuario)
                .orElseThrow(() -> new RuntimeException("El usuario todavía no tiene mazo"));

        return mazoCartaRepository.findByMazoOrderByPosicionAsc(mazo)
                .stream()
                .map(carta -> {
                    PokemonResponse pokemon = pokemonService.obtenerPokemon(carta.getPokemonId());

                    return MazoCartaResponse.builder()
                            .posicion(carta.getPosicion())
                            .pokemon(pokemon)
                            .build();
                })
                .toList();
    }


    @Transactional
    public void limpiarMazo(Usuario usuario) {

        Mazo mazo = mazoRepository.findByUsuario(usuario)
                .orElseThrow(() -> new RuntimeException("No tienes mazo"));

        mazoCartaRepository.deleteByMazo(mazo);

        mazo.setFechaActualizacion(LocalDateTime.now());
        mazoRepository.save(mazo);
    }


    @Transactional
    public void eliminarCartaPorPosicion(Usuario usuario, Integer posicion) {

        Mazo mazo = mazoRepository.findByUsuario(usuario)
                .orElseThrow(() -> new RuntimeException("El usuario todavía no tiene mazo"));

        MazoCarta carta = mazoCartaRepository.findByMazoAndPosicion(mazo, posicion)
                .orElseThrow(() -> new RuntimeException("No hay carta en esa posición"));

        mazoCartaRepository.delete(carta);

        mazo.setFechaActualizacion(LocalDateTime.now());
        mazoRepository.save(mazo);
    }

    @Transactional
    public void moverCartaEnMazo(Usuario usuario, Integer origen, Integer destino) {

        if (origen == null || destino == null || origen < 1 || origen > 6 || destino < 1 || destino > 6) {
            throw new RuntimeException("Las posiciones deben estar entre 1 y 6");
        }

        if (origen.equals(destino)) {
            return;
        }

        Mazo mazo = mazoRepository.findByUsuario(usuario)
                .orElseThrow(() -> new RuntimeException("Mazo no encontrado"));

        MazoCarta cartaOrigen = mazoCartaRepository.findByMazoAndPosicion(mazo, origen)
                .orElseThrow(() -> new RuntimeException("No hay carta en la posición origen"));

        MazoCarta cartaDestino = mazoCartaRepository.findByMazoAndPosicion(mazo, destino)
                .orElse(null);

        if (cartaDestino == null) {
            cartaOrigen.setPosicion(destino);
        } else {
            cartaDestino.setPosicion(origen);
            cartaOrigen.setPosicion(destino);

            mazoCartaRepository.save(cartaDestino);
        }

        mazo.setFechaActualizacion(LocalDateTime.now());

        mazoCartaRepository.save(cartaOrigen);
        mazoRepository.save(mazo);
    }


    public Mazo obtenerEntidadMazo(Usuario usuario) {

        return mazoRepository.findByUsuario(usuario)
                .orElseThrow(() -> new RuntimeException("Mazo no encontrado"));
    }

    public MazoInfoResponse cambiarVisibilidadMazo(Usuario usuario) {

        Mazo mazo = obtenerEntidadMazo(usuario);

        mazo.setPublico(!mazo.isPublico());
        mazo.setFechaActualizacion(LocalDateTime.now());

        Mazo mazoGuardado = mazoRepository.save(mazo);

        return new MazoInfoResponse(
                mazoGuardado.getId(),
                mazoGuardado.isPublico()
        );
    }

    public List<MazoSocialResponse> obtenerMazosPublicos(Usuario usuario, String orden) {

        List<Mazo> mazos = mazoRepository
                .findMazosPublicosDeOtrosUsuarios(usuario.getId());

        return mazos.stream()
                // evitar mazos vacíos
                //.filter(mazo -> !mazo.getCartas().isEmpty())
                .filter(mazoCartaRepository::existsByMazo)
                .map(mazo -> {

                    List<MazoCartaResponse> cartas = mazoCartaRepository.findByMazoOrderByPosicionAsc(mazo)
                            .stream()
                            .map(carta -> {
                                PokemonResponse pokemon = pokemonService.obtenerPokemon(carta.getPokemonId());

                                return MazoCartaResponse.builder()
                                        .posicion(carta.getPosicion())
                                        .pokemon(pokemon)
                                        .build();
                            })
                            .toList();

                    long likes = votoMazoRepository.countByMazoAndTipo(
                            mazo,
                            TipoVoto.LIKE
                    );

                    long dislikes = votoMazoRepository.countByMazoAndTipo(
                            mazo,
                            TipoVoto.DISLIKE
                    );

                    TipoVoto miVoto = votoMazoRepository
                            .findByUsuarioAndMazo(usuario, mazo)
                            .map(VotoMazo::getTipo)
                            .orElse(null);

                    return new MazoSocialResponse(
                            mazo.getId(),
                            mazo.getUsuario().getNombreUsuario(),
                            likes,
                            dislikes,
                            cartas,
                            miVoto
                    );

                })
                .sorted((m1, m2) -> {

                    if ("recientes".equalsIgnoreCase(orden)) {
                        return Long.compare(m2.getMazoId(), m1.getMazoId());
                    }

                    return Long.compare(m2.getLikes(), m1.getLikes());
                })
                .toList();
    }

}