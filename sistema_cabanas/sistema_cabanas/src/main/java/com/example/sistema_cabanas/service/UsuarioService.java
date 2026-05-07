package com.example.sistema_cabanas.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.sistema_cabanas.entity.Usuario;
import com.example.sistema_cabanas.repository.UsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario registrar(Usuario usuario) {
        // Validar si email ya existe
        if (usuarioRepository.findByEmail(usuario.getEmail()).isPresent()) {
            throw new RuntimeException("El email ya existe");
        }

        // Asignar rol default
        usuario.setRol("USER");
        return usuarioRepository.save(usuario);
    }

    public Usuario login(String email, String password) {
        Usuario u = usuarioRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (!u.getPassword().equals(password)) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        return u; // 🔥 Devuelve objeto Usuario para guardar en localStorage
    }
}