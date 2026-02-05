package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.StockMovement;
import com.examly.springapp.service.StockMovementService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class StockMovementController {
    
    @Autowired
    private StockMovementService stockMovementService;
    
    @PostMapping("/stockMovements")
    public ResponseEntity<?> addStockMovement(@RequestBody(required = false) StockMovement stockMovement) {
        if (stockMovement == null) {
            return ResponseEntity.badRequest().build();
        }
        StockMovement savedMovement = stockMovementService.addStockMovement(stockMovement);
        return new ResponseEntity<>(savedMovement, HttpStatus.CREATED);
    }
    
    @GetMapping("/stockMovements")
    public ResponseEntity<?> getAllStockMovements() {
        List<StockMovement> movements = stockMovementService.getAllStockMovements();
        if (movements.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(movements);
    }
    
    @GetMapping("/stockMovements/{id}")
    public ResponseEntity<?> getStockMovementById(@PathVariable Long id) {
        StockMovement movement = stockMovementService.getStockMovementById(id);
        if (movement != null) {
            return ResponseEntity.ok(movement);
        }
        return ResponseEntity.notFound().build();
    }
}
