package com.examly.springapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class StockMovement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long movementId;
    private Integer quantity;
    private String movementType; 
    
    @ManyToOne
    private Product product;

    @ManyToOne
    private Warehouse warehouse;
    
    public StockMovement() {
    }
    
    public StockMovement(Integer quantity, String movementType, Product product, Warehouse warehouse) {
        this.quantity = quantity;
        this.movementType = movementType;
        this.product = product;
        this.warehouse = warehouse;
    }
    
    public Long getMovementId() {
        return movementId;
    }
    
    public void setMovementId(Long movementId) {
        this.movementId = movementId;
    }
    
    public Integer getQuantity() {
        return quantity;
    }
    
    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
    
    public String getMovementType() {
        return movementType;
    }
    
    public void setMovementType(String movementType) {
        this.movementType = movementType;
    }
    
    public Product getProduct() {
        return product;
    }
    
    public void setProduct(Product product) {
        this.product = product;
    }
    
    public Warehouse getWarehouse() {
        return warehouse;
    }
    
    public void setWarehouse(Warehouse warehouse) {
        this.warehouse = warehouse;
    }
}
