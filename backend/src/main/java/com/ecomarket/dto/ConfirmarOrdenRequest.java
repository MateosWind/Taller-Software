package com.ecomarket.dto;

import jakarta.validation.constraints.Size;

public record ConfirmarOrdenRequest(
        @Size(max = 500) String mensaje
) {
}
