package com.ecomarket.service;

import com.ecomarket.model.Carrito;
import com.ecomarket.model.ItemOrden;
import com.ecomarket.model.Orden;
import com.ecomarket.model.Producto;
import com.ecomarket.repository.OrdenRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class OrdenService {

    private final OrdenRepository ordenRepository;
    private final CarritoService carritoService;

    public OrdenService(OrdenRepository ordenRepository, CarritoService carritoService) {
        this.ordenRepository = ordenRepository;
        this.carritoService = carritoService;
    }

    public Orden confirmar(String mensaje) {
        Carrito carrito = carritoService.obtenerCarrito();
        if (carrito.getItems().isEmpty()) {
            throw new IllegalArgumentException("No se puede confirmar un carrito vacio");
        }

        Orden orden = new Orden();
        orden.setFecha(LocalDateTime.now());
        orden.setMensaje(mensaje);

        // copiamos cada item del carrito a la orden congelando nombre y precio, y descontamos el stock
        carrito.getItems().forEach(item -> {
            Producto producto = item.getProducto();
            int cantidadComprada = item.getCantidad();

            if (producto.getStock() < cantidadComprada) {
                throw new IllegalArgumentException("Stock insuficiente para el producto: " 
                        + producto.getNombre() + " (Disponible: " + producto.getStock() + ")");
            }

            producto.setStock(producto.getStock() - cantidadComprada);

            ItemOrden detalle = new ItemOrden();
            detalle.setProducto(producto);
            detalle.setNombreProducto(producto.getNombre());
            detalle.setPrecioUnitario(producto.getPrecio());
            detalle.setCantidad(cantidadComprada);
            orden.agregarItem(detalle);
        });

        orden.setTotal(carrito.getTotal());
        Orden guardada = ordenRepository.save(orden);

        // una vez confirmada la orden el carrito queda vacio
        carritoService.vaciar();
        return guardada;
    }

    public List<Orden> historial() {
        return ordenRepository.findAllByOrderByFechaDesc();
    }

    public Orden buscarPorId(Long id) {
        return ordenRepository.findById(id)
                .orElseThrow(() -> new com.ecomarket.exception.RecursoNoEncontradoException(
                        "No existe la orden con id " + id));
    }
}
