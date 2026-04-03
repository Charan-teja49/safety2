package com.newproject.ecommerce.service;

import com.newproject.ecommerce.dto.cart.CartItemResponse;
import com.newproject.ecommerce.dto.order.OrderItemResponse;
import com.newproject.ecommerce.dto.product.ProductResponse;
import com.newproject.ecommerce.model.CartItem;
import com.newproject.ecommerce.model.OrderItem;
import com.newproject.ecommerce.model.Product;

import java.math.BigDecimal;

public final class MapperUtil {
    private MapperUtil() {
    }

    public static ProductResponse toProductResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stock(product.getStock())
                .rating(product.getRating())
                .totalSales(product.getTotalSales())
                .build();
    }

    public static CartItemResponse toCartItemResponse(CartItem item) {
        BigDecimal lineTotal = item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
        return CartItemResponse.builder()
                .id(item.getId())
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .quantity(item.getQuantity())
                .unitPrice(item.getUnitPrice())
                .lineTotal(lineTotal)
                .build();
    }

    public static OrderItemResponse toOrderItemResponse(OrderItem item) {
        BigDecimal lineTotal = item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
        return OrderItemResponse.builder()
                .id(item.getId())
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .quantity(item.getQuantity())
                .unitPrice(item.getUnitPrice())
                .lineTotal(lineTotal)
                .returnStatus(item.getReturnStatus())
                .build();
    }
}
