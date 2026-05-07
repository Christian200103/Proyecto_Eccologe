package com.example.sistema_cabanas.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Cabana {

	 @Id
	 @GeneratedValue(strategy = GenerationType.IDENTITY)
	 private Long id;

	 private String nombre;
	 private String descripcion;
	 private Double precio;
	 private int capacidad;
	 private int camas;
	 private int banos;
	 private String ubicacion;
	 private String imagen;
}


