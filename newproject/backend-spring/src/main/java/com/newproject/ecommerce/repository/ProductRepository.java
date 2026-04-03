package com.newproject.ecommerce.repository;

import com.newproject.ecommerce.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findTop10ByOrderByTotalSalesDesc();

    List<Product> findTop10ByOrderByRatingDesc();
}
