package com.example.sistema_cabanas.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.sistema_cabanas.entity.Cabana;

@Repository
public interface CabanaRepository extends JpaRepository<Cabana, Long> {
}
