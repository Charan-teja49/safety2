package com.newproject.ecommerce.service.impl;

import com.newproject.ecommerce.dto.order.OrderResponse;
import com.newproject.ecommerce.exception.BusinessException;
import com.newproject.ecommerce.exception.ResourceNotFoundException;
import com.newproject.ecommerce.model.*;
import com.newproject.ecommerce.repository.CartRepository;
import com.newproject.ecommerce.repository.OrderItemRepository;
import com.newproject.ecommerce.repository.OrderRepository;
import com.newproject.ecommerce.repository.ProductRepository;
import com.newproject.ecommerce.repository.UserRepository;
import com.newproject.ecommerce.service.MapperUtil;
import com.newproject.ecommerce.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderServiceImpl implements OrderService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;

    @Value("${app.return-window-days:7}")
    private long returnWindowDays;

    @Override
    public OrderResponse placeOrder(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new BusinessException("Cart is empty"));

        if (cart.getItems().isEmpty()) {
            throw new BusinessException("Cart is empty");
        }

        Order order = new Order();
        order.setUser(user);
        order.setStatus(OrderStatus.CONFIRMED);

        BigDecimal total = BigDecimal.ZERO;
        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();
            if (product.getStock() < cartItem.getQuantity()) {
                throw new BusinessException("Insufficient stock for product: " + product.getName());
            }

            product.setStock(product.getStock() - cartItem.getQuantity());
            product.setTotalSales(product.getTotalSales() + cartItem.getQuantity());

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setUnitPrice(cartItem.getUnitPrice());
            order.getItems().add(orderItem);

            total = total.add(cartItem.getUnitPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
        }

        order.setTotalAmount(total);
        Order saved = orderRepository.save(order);
        productRepository.saveAll(order.getItems().stream().map(OrderItem::getProduct).toList());

        cart.getItems().clear();
        cartRepository.save(cart);

        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> orderHistory(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream().map(this::toResponse).toList();
    }

    @Override
    public OrderResponse requestReturn(Long orderId, Long orderItemId, String reason) {
        if (reason == null || reason.isBlank()) {
            throw new BusinessException("Return reason is required");
        }

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        OrderItem item = orderItemRepository.findById(orderItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Order item not found with id: " + orderItemId));

        if (!item.getOrder().getId().equals(order.getId())) {
            throw new BusinessException("Order item does not belong to the provided order");
        }

        long daysSinceOrder = ChronoUnit.DAYS.between(order.getCreatedAt(), LocalDateTime.now());
        if (daysSinceOrder > returnWindowDays) {
            throw new BusinessException("Return window expired. Allowed within " + returnWindowDays + " days");
        }

        if (item.getReturnStatus() != ReturnStatus.NOT_REQUESTED) {
            throw new BusinessException("Return already requested or processed for this item");
        }

        item.setReturnStatus(ReturnStatus.REQUESTED);
        item.setReturnRequestedAt(LocalDateTime.now());
        orderItemRepository.save(item);

        return toResponse(order);
    }

    private OrderResponse toResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .userId(order.getUser().getId())
                .status(order.getStatus())
                .totalAmount(order.getTotalAmount())
                .createdAt(order.getCreatedAt())
                .items(order.getItems().stream().map(MapperUtil::toOrderItemResponse).toList())
                .build();
    }
}
