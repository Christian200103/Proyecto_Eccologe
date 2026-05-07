package com.example.sistema_cabanas.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.sistema_cabanas.entity.Cabana;
import com.example.sistema_cabanas.service.CabanaService;

@RestController
@RequestMapping("/cabanas")
@CrossOrigin
public class CabanaController {

    @Autowired
    private CabanaService cabanaService;

    @GetMapping
    public List<Cabana> listar() {
        return cabanaService.listar();
    }
    @GetMapping("/{id}") // ✅ NUEVO
    public Cabana obtenerPorId(@PathVariable Long id) {
        return cabanaService.obtenerPorId(id); // crea este método en tu service
    }

    @PostMapping
    public Cabana crear(@RequestBody Cabana cabana) {
        return cabanaService.guardar(cabana);
    }
    @PutMapping("/{id}")
    public Cabana actualizar(@PathVariable Long id, @RequestBody Cabana cabana) {
        cabana.setId(id);
        return cabanaService.guardar(cabana);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        try {
            cabanaService.eliminar(id);
            return ResponseEntity.ok("Cabaña eliminada");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
