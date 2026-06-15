package com.pokecardcollector.api.repository;

import com.pokecardcollector.api.model.ColeccionPokemon;
import com.pokecardcollector.api.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ColeccionPokemonRepository
        extends JpaRepository<ColeccionPokemon, Long> {

    List<ColeccionPokemon> findByUsuario(Usuario usuario);

    Optional<ColeccionPokemon> findByUsuarioAndPokemonId(
            Usuario usuario,
            Integer pokemonId
    );
}