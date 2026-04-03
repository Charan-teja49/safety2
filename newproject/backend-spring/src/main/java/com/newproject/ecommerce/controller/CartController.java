package com.newproject.ecommerce.controller;

import com.newproject.ecommerce.dto.ApiResponse;
import com.newproject.ecommerce.dto.cart.CartItemRequest;
import com.newproject.ecommerce.dto.cart.CartResponse;
import com.newproject.ecommerce.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/carts")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping("/{userId}")
    public ApiResponse<CartResponse> getCart(@PathVariable Long userId) {
        return new ApiResponse<>("Cart fetched", cartService.getCartByUserId(userId));
    }

    @PostMapping("/{userId}/items")
    public ApiResponse<CartResponse> addItem(@PathVariable Long userId, @Valid @RequestBody CartItemRequest request) {
        return new ApiResponse<>("Cart item added", cartService.addItem(userId, request));
    }

    @PutMapping("/{userId}/items/{cartItemId}")
    public ApiResponse<CartResponse> updateItem(
            @PathVariable Long userId,
            @PathVariable Long cartItemId,
            @RequestParam Integer quantity
    ) {
        return new ApiResponse<>("Cart item updated", cartService.updateItem(userId, cartItemId, quantity));
    }

    @DeleteMapping("/{userId}/items/{cartItemId}")
    public ApiResponse<CartResponse> removeItem(@PathVariable Long userId, @PathVariable Long cartItemId) {
        return new ApiResponse<>("Cart item removed", cartService.removeItem(userId, cartItemId));
    }

    @DeleteMapping("/{userId}/items")
    public ApiResponse<Void> clear(@PathVariable Long userId) {
        cartService.clearCart(userId);
        return new ApiResponse<>("Cart cleared", null);
    }
}
