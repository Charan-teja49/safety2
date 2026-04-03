package com.newproject.ecommerce.service;

import com.newproject.ecommerce.dto.cart.CartItemRequest;
import com.newproject.ecommerce.dto.cart.CartResponse;

public interface CartService {
    CartResponse getCartByUserId(Long userId);

    CartResponse addItem(Long userId, CartItemRequest request);

    CartResponse updateItem(Long userId, Long cartItemId, Integer quantity);

    CartResponse removeItem(Long userId, Long cartItemId);

    void clearCart(Long userId);
}
