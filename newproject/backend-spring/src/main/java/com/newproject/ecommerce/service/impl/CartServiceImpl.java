package com.newproject.ecommerce.service.impl;

import com.newproject.ecommerce.dto.cart.CartItemRequest;
import com.newproject.ecommerce.dto.cart.CartResponse;
import com.newproject.ecommerce.exception.BusinessException;
import com.newproject.ecommerce.exception.ResourceNotFoundException;
import com.newproject.ecommerce.model.Cart;
import com.newproject.ecommerce.model.CartItem;
import com.newproject.ecommerce.model.Product;
import com.newproject.ecommerce.model.User;
import com.newproject.ecommerce.repository.CartRepository;
import com.newproject.ecommerce.repository.ProductRepository;
import com.newproject.ecommerce.repository.UserRepository;
import com.newproject.ecommerce.service.CartService;
import com.newproject.ecommerce.service.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
@Transactional
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public CartResponse getCartByUserId(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return toResponse(cart);
    }

    @Override
    public CartResponse addItem(Long userId, CartItemRequest request) {
        Cart cart = getOrCreateCart(userId);
        Product product = getProductOrThrow(request.getProductId());

        if (product.getStock() < request.getQuantity()) {
            throw new BusinessException("Insufficient stock available");
        }

        CartItem item = cart.getItems().stream()
                .filter(existing -> existing.getProduct().getId().equals(product.getId()))
                .findFirst()
                .orElse(null);

        if (item == null) {
            item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setUnitPrice(product.getPrice());
            item.setQuantity(request.getQuantity());
            cart.getItems().add(item);
        } else {
            int newQty = item.getQuantity() + request.getQuantity();
            if (product.getStock() < newQty) {
                throw new BusinessException("Insufficient stock available");
            }
            item.setQuantity(newQty);
        }

        return toResponse(cartRepository.save(cart));
    }

    @Override
    public CartResponse updateItem(Long userId, Long cartItemId, Integer quantity) {
        Cart cart = getOrCreateCart(userId);
        CartItem item = cart.getItems().stream()
                .filter(it -> it.getId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (quantity < 1) {
            throw new BusinessException("Quantity must be at least 1");
        }
        if (item.getProduct().getStock() < quantity) {
            throw new BusinessException("Insufficient stock available");
        }

        item.setQuantity(quantity);
        return toResponse(cartRepository.save(cart));
    }

    @Override
    public CartResponse removeItem(Long userId, Long cartItemId) {
        Cart cart = getOrCreateCart(userId);
        boolean removed = cart.getItems().removeIf(it -> it.getId().equals(cartItemId));
        if (!removed) {
            throw new ResourceNotFoundException("Cart item not found");
        }
        return toResponse(cartRepository.save(cart));
    }

    @Override
    public void clearCart(Long userId) {
        Cart cart = getOrCreateCart(userId);
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    private Cart getOrCreateCart(Long userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
                    Cart cart = new Cart();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    private Product getProductOrThrow(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    private CartResponse toResponse(Cart cart) {
        BigDecimal total = cart.getItems().stream()
                .map(item -> item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return CartResponse.builder()
                .id(cart.getId())
                .userId(cart.getUser().getId())
                .items(cart.getItems().stream().map(MapperUtil::toCartItemResponse).toList())
                .total(total)
                .build();
    }
}
