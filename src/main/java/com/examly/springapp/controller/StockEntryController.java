package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.StockEntry;
import com.examly.springapp.service.StockEntryService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class StockEntryController {
    
    @Autowired
    private StockEntryService stockEntryService;
    
    @PostMapping("/stockEntries")
    public ResponseEntity<?> addStockEntry(@RequestBody(required = false) StockEntry stockEntry) {
        if (stockEntry == null) {
            return ResponseEntity.badRequest().build();
        }
        StockEntry savedEntry = stockEntryService.addStockEntry(stockEntry);
        return new ResponseEntity<>(savedEntry, HttpStatus.CREATED);
    }
    
    @GetMapping("/stockEntries")
    public ResponseEntity<?> getAllStockEntries() {
        List<StockEntry> entries = stockEntryService.getAllStockEntries();
        if (entries.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(entries);
    }
    
    @GetMapping("/stockEntries/{id}")
    public ResponseEntity<?> getStockEntryById(@PathVariable Long id) {
        StockEntry entry = stockEntryService.getStockEntryById(id);
        if (entry != null) {
            return ResponseEntity.ok(entry);
        }
        return ResponseEntity.notFound().build();
    }
}
