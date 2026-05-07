package com.example.sistema_cabanas.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.sistema_cabanas.entity.Usuario;
import com.example.sistema_cabanas.repository.UsuarioRepository;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // 🔥 ACTUALIZAR PERFIL
    @PutMapping("/{id}")
    public Usuario actualizar(@PathVariable Long id, @RequestBody Usuario datos) {

        Usuario u = usuarioRepository.findById(id).orElseThrow();

        u.setNombre(datos.getNombre());
        u.setTelefono(datos.getTelefono());

        if (datos.getPassword() != null && !datos.getPassword().isEmpty()) {
            u.setPassword(datos.getPassword());
        }

        return usuarioRepository.save(u);
    }
    @GetMapping("/{id}")
    public Usuario obtener(@PathVariable Long id) {
        return usuarioRepository.findById(id).orElseThrow();
    }
}