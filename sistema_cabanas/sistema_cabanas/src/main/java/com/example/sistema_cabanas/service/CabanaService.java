package com.example.sistema_cabanas.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sistema_cabanas.entity.Cabana;
import com.example.sistema_cabanas.entity.Reserva;
import com.example.sistema_cabanas.repository.CabanaRepository;
import com.example.sistema_cabanas.repository.ReservaRepository;

@Service
public class CabanaService {

	@Autowired
	private ReservaRepository reservaRepository;
    @Autowired
    private CabanaRepository cabanaRepository;

    public List<Cabana> listar() {
        return cabanaRepository.findAll();
    }

    public Cabana guardar(Cabana cabana) {
        return cabanaRepository.save(cabana);
    }
    public Cabana obtenerPorId(Long id) {
    	Optional<Cabana> cabana = cabanaRepository.findById(id);
        return cabanaRepository.findById(id).orElse(null);
    }
    public void eliminar(Long id) {
        List<Reserva> reservas = reservaRepository.findByCabanaId(id);

        if (!reservas.isEmpty()) {
            throw new RuntimeException("No se puede eliminar, tiene reservas");
        }

        cabanaRepository.deleteById(id);
    }
    
    
    
}
