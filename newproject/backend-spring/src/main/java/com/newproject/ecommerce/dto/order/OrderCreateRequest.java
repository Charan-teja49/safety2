package com.newproject.ecommerce.dto.order;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderCreateRequest {
    @NotNull(message = "User ID is required")
    private Long userId;
}
