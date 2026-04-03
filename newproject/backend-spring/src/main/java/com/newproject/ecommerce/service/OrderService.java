package com.newproject.ecommerce.service;

import com.newproject.ecommerce.dto.order.OrderResponse;

import java.util.List;

public interface OrderService {
    OrderResponse placeOrder(Long userId);

    List<OrderResponse> orderHistory(Long userId);

    OrderResponse requestReturn(Long orderId, Long orderItemId, String reason);
}
