package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepo;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private UserRepo userRepo;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginData) {
        String emailOrUsername = loginData.get("emailOrUsername");
        String password = loginData.get("password");
        
        if (emailOrUsername == null || password == null) {
            return ResponseEntity.badRequest().body("Email/Username and password are required");
        }
        
        User user = userRepo.findByEmail(emailOrUsername)
                .orElse(userRepo.findByUsername(emailOrUsername).orElse(null));
        
        if (user == null || !user.getPassword().equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", Map.of(
            "userId", user.getUserId(),
            "username", user.getUsername(),
            "email", user.getEmail()
        ));
        
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        if (user.getEmail() == null || user.getUsername() == null || user.getPassword() == null) {
            return ResponseEntity.badRequest().body("All fields are required");
        }
        
        if (userRepo.existsByEmail(user.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists");
        }
        
        User savedUser = userRepo.save(user);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "User registered successfully");
        response.put("user", Map.of(
            "userId", savedUser.getUserId(),
            "username", savedUser.getUsername(),
            "email", savedUser.getEmail()
        ));
        
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}