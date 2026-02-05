package com.examly.springapp.configuration;

import com.examly.springapp.model.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CategoryRepo categoryRepo;
    
    @Autowired
    private ProductRepo productRepo;
    
    @Autowired
    private WarehouseRepo warehouseRepo;
    
    @Autowired
    private StockEntryRepo stockEntryRepo;
    
    @Autowired
    private StockMovementRepo stockMovementRepo;
    
    @Autowired
    private UserRepo userRepo;

    @Override
    public void run(String... args) throws Exception {
        initializeData();
    }
    
    private void initializeData() {
        // Create default user
        User defaultUser = new User();
        defaultUser.setEmail("admin@inventory.com");
        defaultUser.setUsername("admin");
        defaultUser.setPassword("admin123");
        userRepo.save(defaultUser);
        
        // Create Categories
        Category electronics = new Category();
        electronics.setCategoryName("Electronics");
        electronics = categoryRepo.save(electronics);
        
        Category clothing = new Category();
        clothing.setCategoryName("Clothing");
        clothing = categoryRepo.save(clothing);
        
        Category grocery = new Category();
        grocery.setCategoryName("Grocery");
        grocery = categoryRepo.save(grocery);
        
        // Create Products
        Product laptop = new Product();
        laptop.setProductName("Laptop");
        laptop.setDescription("High-performance laptop for business use");
        laptop.setCategory(electronics);
        laptop = productRepo.save(laptop);
        
        Product smartphone = new Product();
        smartphone.setProductName("Smartphone");
        smartphone.setDescription("Latest model smartphone with advanced features");
        smartphone.setCategory(electronics);
        smartphone = productRepo.save(smartphone);
        
        Product tshirt = new Product();
        tshirt.setProductName("T-Shirt");
        tshirt.setDescription("Cotton t-shirt available in various sizes");
        tshirt.setCategory(clothing);
        tshirt = productRepo.save(tshirt);
        
        Product rice = new Product();
        rice.setProductName("Rice");
        rice.setDescription("Premium quality basmati rice");
        rice.setCategory(grocery);
        rice = productRepo.save(rice);
        
        // Create Warehouses
        Warehouse mainWarehouse = new Warehouse();
        mainWarehouse.setName("Main Warehouse");
        mainWarehouse.setLocation("New York");
        mainWarehouse = warehouseRepo.save(mainWarehouse);
        
        Warehouse secondaryWarehouse = new Warehouse();
        secondaryWarehouse.setName("Secondary Warehouse");
        secondaryWarehouse.setLocation("Los Angeles");
        secondaryWarehouse = warehouseRepo.save(secondaryWarehouse);
        
        // Create Stock Entries
        StockEntry entry1 = new StockEntry();
        entry1.setProduct(laptop);
        entry1.setWarehouse(mainWarehouse);
        entry1.setQuantity(50);
        stockEntryRepo.save(entry1);
        
        StockEntry entry2 = new StockEntry();
        entry2.setProduct(smartphone);
        entry2.setWarehouse(mainWarehouse);
        entry2.setQuantity(100);
        stockEntryRepo.save(entry2);
        
        StockEntry entry3 = new StockEntry();
        entry3.setProduct(tshirt);
        entry3.setWarehouse(secondaryWarehouse);
        entry3.setQuantity(200);
        stockEntryRepo.save(entry3);
        
        // Create Stock Movements
        StockMovement movement1 = new StockMovement();
        movement1.setProduct(laptop);
        movement1.setWarehouse(mainWarehouse);
        movement1.setMovementType("IN");
        movement1.setQuantity(25);
        stockMovementRepo.save(movement1);
        
        StockMovement movement2 = new StockMovement();
        movement2.setProduct(smartphone);
        movement2.setWarehouse(mainWarehouse);
        movement2.setMovementType("OUT");
        movement2.setQuantity(10);
        stockMovementRepo.save(movement2);
        
        System.out.println("Sample data initialized successfully!");
    }
}