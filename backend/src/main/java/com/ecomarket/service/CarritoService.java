package com.ecomarket.service;

import com.ecomarket.exception.RecursoNoEncontradoException;
import com.ecomarket.model.Carrito;
import com.ecomarket.model.ItemCarrito;
import com.ecomarket.model.Producto;
import com.ecomarket.repository.CarritoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CarritoService {

    private final CarritoRepository carritoRepository;
    private final ProductoService productoService;

    public CarritoService(CarritoRepository carritoRepository, ProductoService productoService) {
        this.carritoRepository = carritoRepository;
        this.productoService = productoService;
    }

    // La app no maneja usuarios, asi que trabajamos con un unico carrito activo.
    // Si todavia no existe lo creamos la primera vez que se consulta.
    // ponytail: carrito unico; si en el futuro hay login, agregar usuario_id y buscar por ese campo
    public Carrito obtenerCarrito() {
        return carritoRepository.findAll().stream()
                .findFirst()
                .orElseGet(() -> carritoRepository.save(new Carrito()));
    }

    public Carrito agregarItem(Long productoId, int cantidad) {
        Carrito carrito = obtenerCarrito();
        Producto producto = productoService.buscarPorId(productoId);

        // si el producto ya esta en el carrito sumamos la cantidad
        ItemCarrito existente = carrito.getItems().stream()
                .filter(i -> i.getProducto().getId().equals(productoId))
                .findFirst()
                .orElse(null);

        if (existente != null) {
            existente.setCantidad(existente.getCantidad() + cantidad);
        } else {
            ItemCarrito item = new ItemCarrito();
            item.setCarrito(carrito);
            item.setProducto(producto);
            item.setCantidad(cantidad);
            carrito.getItems().add(item);
        }

        return carritoRepository.save(carrito);
    }

    public Carrito actualizarCantidad(Long itemId, int cantidad) {
        Carrito carrito = obtenerCarrito();
        ItemCarrito item = carrito.getItems().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new RecursoNoEncontradoException("El item " + itemId + " no esta en el carrito"));
        item.setCantidad(cantidad);
        return carritoRepository.save(carrito);
    }

    public Carrito eliminarItem(Long itemId) {
        Carrito carrito = obtenerCarrito();
        boolean removido = carrito.getItems().removeIf(i -> i.getId().equals(itemId));
        if (!removido) {
            throw new RecursoNoEncontradoException("El item " + itemId + " no esta en el carrito");
        }
        return carritoRepository.save(carrito);
    }

    public void vaciar() {
        Carrito carrito = obtenerCarrito();
        carrito.getItems().clear();
        carritoRepository.save(carrito);
    }
}
