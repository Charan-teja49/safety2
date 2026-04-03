package com.newproject.ecommerce.dto.order;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReturnRequestDto {
    @NotBlank(message = "Return reason is required")
    private String reason;
}
