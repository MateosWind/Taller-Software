package com.ecomarket.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record AgregarItemRequest(
        @NotNull Long productoId,
        @NotNull @Min(1) Integer cantidad
) {
}
