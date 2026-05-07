package com.example.sistema_cabanas.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.sistema_cabanas.entity.Reserva;
@Repository
public interface ReservaRepository extends JpaRepository<Reserva, Long> {

    @Query("SELECT r FROM Reserva r WHERE r.cabana.id = :cabanaId AND " +
           "(r.fechaInicio <= :fin AND r.fechaFin >= :inicio)")
    List<Reserva> findConflictos(Long cabanaId, LocalDate inicio, LocalDate fin);
    List<Reserva> findByCabanaId(Long cabanaId);
    List<Reserva> findByUsuarioId(Long usuarioId);
    
}