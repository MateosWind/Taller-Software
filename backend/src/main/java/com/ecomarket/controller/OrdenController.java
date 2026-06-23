package com.ecomarket.controller;

import com.ecomarket.dto.ConfirmarOrdenRequest;
import com.ecomarket.model.Orden;
import com.ecomarket.service.OrdenService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ordenes")
public class OrdenController {

    private final OrdenService ordenService;

    public OrdenController(OrdenService ordenService) {
        this.ordenService = ordenService;
    }

    @PostMapping
    public ResponseEntity<Orden> confirmar(@Valid @RequestBody(required = false) ConfirmarOrdenRequest request) {
        String mensaje = request != null ? request.mensaje() : null;
        Orden orden = ordenService.confirmar(mensaje);
        return ResponseEntity.status(HttpStatus.CREATED).body(orden);
    }

    @GetMapping
    public List<Orden> historial() {
        return ordenService.historial();
    }

    @GetMapping("/{id}")
    public Orden detalle(@PathVariable Long id) {
        return ordenService.buscarPorId(id);
    }
}
