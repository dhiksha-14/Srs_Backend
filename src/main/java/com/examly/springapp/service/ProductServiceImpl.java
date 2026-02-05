package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.examly.springapp.model.Product;
import com.examly.springapp.repository.ProductRepo;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepo productRepo;

    @Override
    public Product addProduct(Product product) {
        return productRepo.save(product);
    }
    
    @Override
    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }
    
    @Override
    public Product getProductById(Long id) {
        return productRepo.findById(id).orElse(null);
    }
    
    @Override
    public Product updateProduct(Long id, Product product) {
        if (productRepo.existsById(id)) {
            product.setProductId(id);
            return productRepo.save(product);
        }
        return null;
    }
    
    @Override
    public List<Product> getProductsByCategory(String categoryName) {
        return productRepo.findByCategoryName(categoryName);
    }
    
    @Override
    public List<Product> getProductsByName(String name) {
        return productRepo.findByProductName(name);
    }
    
    @Override
    public void deleteProduct(Long id) {
        try {
            if (productRepo.existsById(id)) {
                productRepo.deleteById(id);
            } else {
                throw new RuntimeException("Product not found with id: " + id);
            }
        } catch (Exception e) {
            throw new RuntimeException("Error deleting product: " + e.getMessage());
        }
    }
}
