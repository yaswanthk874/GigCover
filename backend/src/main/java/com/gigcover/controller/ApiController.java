package com.gigcover.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
public class ApiController {

    // 1. Worker Onboarding / Auth Mock
    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> creds) {
        Map<String, Object> response = new HashMap<>();
        response.put("token", "mock-jwt-token-7x89q");
        response.put("user_id", 101);
        response.put("name", "Rahul Das");
        return ResponseEntity.ok(response);
    }

    // 2. Buy Policy
    @PostMapping("/policies/buy")
    public ResponseEntity<?> buyPolicy(@RequestBody Map<String, Object> request) {
        // Mocks the purchase flow
        Map<String, Object> response = new HashMap<>();
        response.put("status", "SUCCESS");
        response.put("message", "Weekly Parametric Policy Activated!");
        response.put("policy_id", "POL-2026-X891");
        response.put("premium_paid", request.get("premium_amount"));
        return ResponseEntity.ok(response);
    }

    // 3. Get Worker Dashboard Data
    @GetMapping("/dashboard/{userId}")
    public ResponseEntity<?> getDashboard(@PathVariable Long userId) {
        Map<String, Object> response = new HashMap<>();
        response.put("active_policy", "POL-2026-X891");
        response.put("coverage_amount", 5000.00);
        response.put("risk_zone", "High (Heavy Rain Expected)");
        response.put("smart_recommendation", "Consider working in Indiranagar today to avoid waterlogging limits.");
        return ResponseEntity.ok(response);
    }
}
