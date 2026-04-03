package com.newproject.ecommerce.service.impl;

import com.newproject.ecommerce.dto.product.ProductRequest;
import com.newproject.ecommerce.dto.product.ProductResponse;
import com.newproject.ecommerce.exception.ResourceNotFoundException;
import com.newproject.ecommerce.model.Product;
import com.newproject.ecommerce.repository.ProductRepository;
import com.newproject.ecommerce.service.MapperUtil;
import com.newproject.ecommerce.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    public ProductResponse create(ProductRequest request) {
        Product product = new Product();
        applyRequest(product, request);
        return MapperUtil.toProductResponse(productRepository.save(product));
    }

    @Override
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = getProductOrThrow(id);
        applyRequest(product, request);
        return MapperUtil.toProductResponse(productRepository.save(product));
    }

    @Override
    public void delete(Long id) {
        Product product = getProductOrThrow(id);
        productRepository.delete(product);
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponse getById(Long id) {
        return MapperUtil.toProductResponse(getProductOrThrow(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getAll() {
        return productRepository.findAll().stream().map(MapperUtil::toProductResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getTopSelling() {
        return productRepository.findTop10ByOrderByTotalSalesDesc().stream().map(MapperUtil::toProductResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getTopRated() {
        return productRepository.findTop10ByOrderByRatingDesc().stream().map(MapperUtil::toProductResponse).toList();
    }

    private Product getProductOrThrow(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    private void applyRequest(Product product, ProductRequest request) {
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setRating(request.getRating() == null ? BigDecimal.ZERO : request.getRating());
    }
}
