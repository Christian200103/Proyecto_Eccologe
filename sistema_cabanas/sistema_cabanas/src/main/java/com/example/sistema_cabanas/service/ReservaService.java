package com.example.sistema_cabanas.service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sistema_cabanas.entity.Cabana;
import com.example.sistema_cabanas.entity.Reserva;
import com.example.sistema_cabanas.entity.Usuario;
import com.example.sistema_cabanas.repository.CabanaRepository;
import com.example.sistema_cabanas.repository.ReservaRepository;
import com.example.sistema_cabanas.repository.UsuarioRepository;

@Service
public class ReservaService {

    @Autowired
    private ReservaRepository reservaRepository;

    @Autowired
    private CabanaRepository cabanaRepository;
    
    @Autowired
    private UsuarioRepository usuarioRepository;

    public boolean disponible(Long cabanaId, LocalDate inicio, LocalDate fin) {
        return reservaRepository.findConflictos(cabanaId, inicio, fin).isEmpty();
    }

    public Reserva crearReserva(Long cabanaId, Long usuarioId, LocalDate inicio, LocalDate fin) {

        if (!disponible(cabanaId, inicio, fin)) {
            throw new RuntimeException("Fechas no disponibles");
        }

        Cabana cabana = cabanaRepository.findById(cabanaId)
                .orElseThrow(() -> new RuntimeException("Cabaña no encontrada"));
        
        Usuario usuario = usuarioRepository.findById(usuarioId)
        	    .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        long dias = ChronoUnit.DAYS.between(inicio, fin);

        Reserva reserva = new Reserva();
        reserva.setCabana(cabana); // 🔥 ESTO ES LO IMPORTANTE
        reserva.setFechaInicio(inicio);
        reserva.setUsuario(usuario);
        reserva.setFechaFin(fin);
        reserva.setTotal(dias * cabana.getPrecio());
        System.out.println(cabana.getNombre());
        System.out.println("USUARIO ID: " + usuarioId);
        System.out.println("USUARIO: " + usuario.getNombre());

        return reservaRepository.save(reserva);
    }
    public List<Reserva> reservasPorCabana(Long cabanaId) {
        return reservaRepository.findByCabanaId(cabanaId); // crea este método en tu repository
    }
    public List<Reserva> reservasPorUsuario(Long usuarioId) {
        return reservaRepository.findByUsuarioId(usuarioId); // ojo: necesitamos este método en el repo
        
    }
    public void eliminarReserva(Long id) {
        if (!reservaRepository.existsById(id)) {
            throw new RuntimeException("Reserva no encontrada");
        }
        reservaRepository.deleteById(id);
    }
    
}
