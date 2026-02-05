package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.StockEntry;
import com.examly.springapp.repository.StockEntryRepo;

@Service
public class StockEntryServiceImpl implements StockEntryService {
    
    @Autowired
    private StockEntryRepo stockEntryRepo;
    
    @Override
    public StockEntry addStockEntry(StockEntry stockEntry) {
        return stockEntryRepo.save(stockEntry);
    }
    
    @Override
    public List<StockEntry> getAllStockEntries() {
        return stockEntryRepo.findAll();
    }
    
    @Override
    public StockEntry getStockEntryById(Long id) {
        return stockEntryRepo.findById(id).orElse(null);
    }
}
