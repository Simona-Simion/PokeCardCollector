package com.pokecardcollector.api.repository;

import com.pokecardcollector.api.model.Mazo;
import com.pokecardcollector.api.model.MazoCarta;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MazoCartaRepository extends JpaRepository<MazoCarta, Long> {

    List<MazoCarta> findByMazoOrderByPosicionAsc(Mazo mazo);

    Optional<MazoCarta> findByMazoAndPosicion(Mazo mazo, Integer posicion);

    void deleteByMazo(Mazo mazo);
    boolean existsByMazo(Mazo mazo);
}