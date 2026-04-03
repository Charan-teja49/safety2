package com.newproject.ecommerce.controller;

import com.newproject.ecommerce.dto.ApiResponse;
import com.newproject.ecommerce.dto.order.OrderCreateRequest;
import com.newproject.ecommerce.dto.order.OrderResponse;
import com.newproject.ecommerce.dto.order.ReturnRequestDto;
import com.newproject.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public ApiResponse<OrderResponse> place(@Valid @RequestBody OrderCreateRequest request) {
        return new ApiResponse<>("Order placed", orderService.placeOrder(request.getUserId()));
    }

    @GetMapping("/history/{userId}")
    public ApiResponse<List<OrderResponse>> history(@PathVariable Long userId) {
        return new ApiResponse<>("Order history fetched", orderService.orderHistory(userId));
    }

    @PostMapping("/{orderId}/items/{orderItemId}/return")
    public ApiResponse<OrderResponse> requestReturn(
            @PathVariable Long orderId,
            @PathVariable Long orderItemId,
            @Valid @RequestBody ReturnRequestDto request
    ) {
        return new ApiResponse<>(
                "Return request submitted",
                orderService.requestReturn(orderId, orderItemId, request.getReason())
        );
    }
}
