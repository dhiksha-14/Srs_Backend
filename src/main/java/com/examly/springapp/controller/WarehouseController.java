package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Warehouse;
import com.examly.springapp.service.WarehouseService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class WarehouseController {
    
    @Autowired
    private WarehouseService warehouseService;
    
    @PostMapping("/warehouses")
    public ResponseEntity<?> addWarehouse(@RequestBody Warehouse warehouse) {
        try {
            if (warehouse == null || warehouse.getName() == null || warehouse.getName().trim().isEmpty() ||
                warehouse.getLocation() == null || warehouse.getLocation().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Name and location are required");
            }
            
            Warehouse savedWarehouse = warehouseService.addWarehouse(warehouse);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedWarehouse);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error saving warehouse: " + e.getMessage());
        }
    }
    
    @GetMapping("/warehouses")
    public ResponseEntity<?> getAllWarehouses() {
        List<Warehouse> warehouses = warehouseService.getAllWarehouses();
        if (warehouses.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(warehouses);
    }
    
    @GetMapping("/warehouses/{id}")
    public ResponseEntity<?> getWarehouseById(@PathVariable Long id) {
        Warehouse warehouse = warehouseService.getWarehouseById(id);
        if (warehouse != null) {
            return ResponseEntity.ok(warehouse);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PutMapping("/warehouses/{id}")
    public ResponseEntity<?> updateWarehouse(@PathVariable Long id, @RequestBody Warehouse warehouse) {
        Warehouse updatedWarehouse = warehouseService.updateWarehouse(id, warehouse);
        if (updatedWarehouse != null) {
            return ResponseEntity.ok(updatedWarehouse);
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/warehouses/location/{location}")
    public ResponseEntity<?> getWarehousesByLocation(@PathVariable String location) {
        List<Warehouse> warehouses = warehouseService.getWarehousesByLocation(location);
        if (warehouses.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(warehouses);
    }
    
    @GetMapping("/warehouses/location/{location}/name/{name}")
    public ResponseEntity<?> getWarehousesByLocationAndName(@PathVariable String location, @PathVariable String name) {
        List<Warehouse> warehouses = warehouseService.getWarehousesByLocationAndName(location, name);
        if (warehouses.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(warehouses);
    }
    
    @DeleteMapping("/warehouses/{id}")
    public ResponseEntity<?> deleteWarehouse(@PathVariable Long id) {
        try {
            warehouseService.deleteWarehouse(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting warehouse: " + e.getMessage());
        }
    }
}
