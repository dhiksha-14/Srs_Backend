package com.examly.springapp.service;

import java.util.List;
import com.examly.springapp.model.StockEntry;

public interface StockEntryService {
    StockEntry addStockEntry(StockEntry stockEntry);
    List<StockEntry> getAllStockEntries();
    StockEntry getStockEntryById(Long id);
}
