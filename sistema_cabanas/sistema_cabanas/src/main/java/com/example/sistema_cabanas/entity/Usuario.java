package com.example.sistema_cabanas.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.Pattern; // ✅ IMPORT CORRECTO
import lombok.Data;

@Entity
@Data
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String email;
    private String password;
    private String rol;

    @Pattern(
        regexp = "^9\\d{8}$",
        message = "El teléfono debe empezar con 9 y tener 9 dígitos"
    )
    private String telefono;

    @JsonIgnore
    @OneToMany(mappedBy = "usuario")
    private List<Reserva> reservas;
}