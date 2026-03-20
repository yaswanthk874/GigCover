package com.gigcover.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class ParametricEngineService {

    /**
     * This method runs automatically every 10 minutes to check weather APIs.
     * If triggers are met, it automatically initiates the claim pipeline.
     */
    @Scheduled(fixedRate = 600000) // Runs every 10 mins
    public void monitorOraclesAndTriggerClaims() {
        System.out.println("[PARAMETRIC ENGINE] Fetching latest weather data for active zones...");

        // Hackathon Mock Logic:
        boolean isHeavyRainstormDetected = mockWeatherApiCheck("Koramangala, BLR");
        
        if (isHeavyRainstormDetected) {
            System.out.println("[ALERT] Rainfall > 50mm detected in Koramangala!");
            System.out.println("[TRIGGER] Identifying active policies in zone...");
            
            // 1. Fetch active policies for this zone
            System.out.println("[CLAIM_GENERATION] Auto-creating claim for user ID 101...");
            
            // 2. Verify with AI Fraud Service
            boolean isFraud = false; // Mock AI call
            
            if (!isFraud) {
                System.out.println("[PAYOUT] Triggering Razorpay Payout of INR 1000 for Policy POL-2026-X891");
            } else {
                System.out.println("[REJECT] Fraud detected: GPS mismatch during rainstorm event.");
            }
        }
    }

    private boolean mockWeatherApiCheck(String zone) {
        // In a real scenario, this calls OpenWeatherMap API
        // For demo purposes, we can trigger it manually via another endpoint
        return true; 
    }
}
