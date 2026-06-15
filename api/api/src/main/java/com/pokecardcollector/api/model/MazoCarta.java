package com.pokecardcollector.api.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "mazo_cartas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MazoCarta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer pokemonId;

    private Integer posicion;

    @ManyToOne
    @JoinColumn(name = "mazo_id")
    private Mazo mazo;
}