package com.ecomarket.controller;

import com.ecomarket.dto.ActualizarCantidadRequest;
import com.ecomarket.dto.AgregarItemRequest;
import com.ecomarket.model.Carrito;
import com.ecomarket.service.CarritoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/carrito")
public class CarritoController {

    private final CarritoService carritoService;

    public CarritoController(CarritoService carritoService) {
        this.carritoService = carritoService;
    }

    @GetMapping
    public Carrito ver() {
        return carritoService.obtenerCarrito();
    }

    @PostMapping("/items")
    public Carrito agregar(@Valid @RequestBody AgregarItemRequest request) {
        return carritoService.agregarItem(request.productoId(), request.cantidad());
    }

    @PutMapping("/items/{itemId}")
    public Carrito actualizar(@PathVariable Long itemId, @Valid @RequestBody ActualizarCantidadRequest request) {
        return carritoService.actualizarCantidad(itemId, request.cantidad());
    }

    @DeleteMapping("/items/{itemId}")
    public Carrito quitar(@PathVariable Long itemId) {
        return carritoService.eliminarItem(itemId);
    }

    @DeleteMapping
    public ResponseEntity<Void> vaciar() {
        carritoService.vaciar();
        return ResponseEntity.noContent().build();
    }
}
