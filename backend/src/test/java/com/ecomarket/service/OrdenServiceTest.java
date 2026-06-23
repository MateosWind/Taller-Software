package com.ecomarket.service;

import com.ecomarket.model.Carrito;
import com.ecomarket.model.ItemCarrito;
import com.ecomarket.model.Orden;
import com.ecomarket.model.Producto;
import com.ecomarket.repository.OrdenRepository;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Verifica que al confirmar una orden el total se calcule sobre los
 * subtotales del carrito y que el carrito quede vacio despues.
 */
class OrdenServiceTest {

    @Test
    void confirmarCalculaTotalYVaciaElCarrito() {
        Carrito carrito = new Carrito();
        carrito.getItems().add(item(producto("Botella", "1000.00"), 2)); // 2000
        carrito.getItems().add(item(producto("Bolsa", "500.00"), 3));    // 1500

        CarritoService carritoService = mock(CarritoService.class);
        when(carritoService.obtenerCarrito()).thenReturn(carrito);

        OrdenRepository ordenRepository = mock(OrdenRepository.class);
        when(ordenRepository.save(any(Orden.class))).thenAnswer(inv -> inv.getArgument(0));

        OrdenService service = new OrdenService(ordenRepository, carritoService);
        Orden orden = service.confirmar("Dejar en porteria");

        assertEquals(new BigDecimal("3500.00"), orden.getTotal());
        assertEquals(2, orden.getItems().size());
        assertEquals("Dejar en porteria", orden.getMensaje());
        verify(carritoService).vaciar();
    }

    @Test
    void confirmarCarritoVacioLanzaError() {
        CarritoService carritoService = mock(CarritoService.class);
        when(carritoService.obtenerCarrito()).thenReturn(new Carrito());

        OrdenService service = new OrdenService(mock(OrdenRepository.class), carritoService);

        assertThrows(IllegalArgumentException.class, () -> service.confirmar(null));
    }

    private Producto producto(String nombre, String precio) {
        Producto p = new Producto();
        p.setNombre(nombre);
        p.setPrecio(new BigDecimal(precio));
        return p;
    }

    private ItemCarrito item(Producto producto, int cantidad) {
        ItemCarrito i = new ItemCarrito();
        i.setProducto(producto);
        i.setCantidad(cantidad);
        return i;
    }
}
