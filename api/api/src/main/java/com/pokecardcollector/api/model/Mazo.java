package com.pokecardcollector.api.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "mazos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Mazo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime fechaActualizacion;

    @Column(nullable = false)
    @Builder.Default
    private boolean publico = false;

    @OneToOne
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;
}