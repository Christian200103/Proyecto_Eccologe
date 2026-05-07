package com.example.sistema_cabanas.controller;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.sistema_cabanas.entity.Reserva;
import com.example.sistema_cabanas.repository.ReservaRepository;
import com.example.sistema_cabanas.service.ReservaService;

@RestController
@RequestMapping("/reservas")
@CrossOrigin
public class ReservaController {

	@Autowired
	private ReservaRepository reservaRepository;
    @Autowired
    private ReservaService reservaService;

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Map<String, String> data) {
        try {
        	System.out.println("ENTRANDO AL CONTROLLER");
        	System.out.println(data); 
        	
            Long cabanaId = Long.parseLong(data.get("cabanaId"));
            Long usuarioId = Long.parseLong(data.get("usuarioId"));
            LocalDate inicio = LocalDate.parse(data.get("fechaInicio"));
            LocalDate fin = LocalDate.parse(data.get("fechaFin"));

            Reserva reserva = reservaService.crearReserva(cabanaId, usuarioId, inicio, fin);

            return ResponseEntity.ok(reserva);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    @GetMapping("/cabana/{id}") // ✅ NUEVO
    public List<Reserva> reservasPorCabana(@PathVariable Long id) {
        return reservaService.reservasPorCabana(id); // crea este método en tu service
    }
    @GetMapping("/usuario/{usuarioId}")
    public List<Reserva> reservasPorUsuario(@PathVariable Long usuarioId) {
        return reservaService.reservasPorUsuario(usuarioId);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        try {
            reservaService.eliminarReserva(id);
            return ResponseEntity.ok("Reserva eliminada");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/admin")
    public List<Reserva> listarTodas() {
        return reservaRepository.findAll();
    }
    
    
}
