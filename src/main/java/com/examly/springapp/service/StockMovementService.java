package com.examly.springapp.service;

import java.util.List;
import com.examly.springapp.model.StockMovement;

public interface StockMovementService {
    StockMovement addStockMovement(StockMovement stockMovement);
    List<StockMovement> getAllStockMovements();
    StockMovement getStockMovementById(Long id);
}
