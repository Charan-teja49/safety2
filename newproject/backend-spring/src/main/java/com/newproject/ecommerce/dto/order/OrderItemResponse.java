package com.newproject.ecommerce.dto.order;

import com.newproject.ecommerce.model.ReturnStatus;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class OrderItemResponse {
    private Long id;
    private Long productId;
    private String productName;
    private Integer quantity;
    private BigDecimal unitPrice;
    private BigDecimal lineTotal;
    private ReturnStatus returnStatus;
}
