package com.examly.springapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class StockEntry {
   
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long stockEntryId;
    private int quantity;
    @ManyToOne
    private Product product;
    @ManyToOne
    private Warehouse warehouse;

    public StockEntry() {
    }
    public StockEntry(Long stockEntryId, int quantity, Product product, Warehouse warehouse) {
        this.stockEntryId = stockEntryId;
        this.quantity = quantity;
        this.product = product;
        this.warehouse = warehouse;
    }
    public Long getStockEntryId() {
        return stockEntryId;
    }
    public void setStockEntryId(Long stockEntryId) {
        this.stockEntryId = stockEntryId;
    }
    public Integer getQuantity() {
        return quantity;
    }
    public void setQuantity(int quantity) {
        this.quantity = quantity;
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
