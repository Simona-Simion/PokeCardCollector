package com.pokecardcollector.api.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "coleccion_pokemon")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ColeccionPokemon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer pokemonId;

    private Integer cantidad;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;
}