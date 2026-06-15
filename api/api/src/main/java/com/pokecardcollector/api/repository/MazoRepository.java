package com.pokecardcollector.api.repository;

import com.pokecardcollector.api.model.Mazo;
import com.pokecardcollector.api.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;


public interface MazoRepository extends JpaRepository<Mazo, Long> {

    Optional<Mazo> findByUsuario(Usuario usuario);

    @Query("SELECT m FROM Mazo m WHERE m.publico = true AND m.usuario.id <> :usuarioId")
    List<Mazo> findMazosPublicosDeOtrosUsuarios(@Param("usuarioId") Long usuarioId);
}