package com.newproject.ecommerce.service;

import com.newproject.ecommerce.dto.product.ProductRequest;
import com.newproject.ecommerce.dto.product.ProductResponse;

import java.util.List;

public interface ProductService {
    ProductResponse create(ProductRequest request);

    ProductResponse update(Long id, ProductRequest request);

    void delete(Long id);

    ProductResponse getById(Long id);

    List<ProductResponse> getAll();

    List<ProductResponse> getTopSelling();

    List<ProductResponse> getTopRated();
}
