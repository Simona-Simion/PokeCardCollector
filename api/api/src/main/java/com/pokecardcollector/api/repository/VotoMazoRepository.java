package com.pokecardcollector.api.repository;

import com.pokecardcollector.api.model.Mazo;
import com.pokecardcollector.api.model.TipoVoto;
import com.pokecardcollector.api.model.Usuario;
import com.pokecardcollector.api.model.VotoMazo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VotoMazoRepository extends JpaRepository<VotoMazo, Long> {

    Optional<VotoMazo> findByUsuarioAndMazo(Usuario usuario, Mazo mazo);

    long countByMazoAndTipo(Mazo mazo, TipoVoto tipo);

    void deleteByUsuarioAndMazo(Usuario usuario, Mazo mazo);
}