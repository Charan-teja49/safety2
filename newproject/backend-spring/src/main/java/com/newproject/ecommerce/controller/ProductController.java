package com.newproject.ecommerce.controller;

import com.newproject.ecommerce.dto.ApiResponse;
import com.newproject.ecommerce.dto.product.ProductRequest;
import com.newproject.ecommerce.dto.product.ProductResponse;
import com.newproject.ecommerce.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @PostMapping
    public ApiResponse<ProductResponse> create(@Valid @RequestBody ProductRequest request) {
        return new ApiResponse<>("Product created", productService.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<ProductResponse> update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return new ApiResponse<>("Product updated", productService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        productService.delete(id);
        return new ApiResponse<>("Product deleted", null);
    }

    @GetMapping("/{id}")
    public ApiResponse<ProductResponse> getById(@PathVariable Long id) {
        return new ApiResponse<>("Product fetched", productService.getById(id));
    }

    @GetMapping
    public ApiResponse<List<ProductResponse>> getAll() {
        return new ApiResponse<>("Products fetched", productService.getAll());
    }

    @GetMapping("/top-selling")
    public ApiResponse<List<ProductResponse>> topSelling() {
        return new ApiResponse<>("Top selling products fetched", productService.getTopSelling());
    }

    @GetMapping("/top-rated")
    public ApiResponse<List<ProductResponse>> topRated() {
        return new ApiResponse<>("Top rated products fetched", productService.getTopRated());
    }
}
