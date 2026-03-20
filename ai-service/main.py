from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import random
import datetime

# Mock ML models represented as functions for the demo.
def predict_risk_score(weather_temp: float, rainfall_mm: float, aqi: int, location: str) -> dict:
    # A simple deterministic formula mimicking a RandomForestRegressor output
    base_risk = 10
    if weather_temp > 40:
        base_risk += 30
    if rainfall_mm > 20:
        base_risk += 40
    if aqi > 300:
        base_risk += 20
        
    score = min(100, base_risk + random.randint(-5, 5))
    
    # Pricing logic: Every 1 risk point = 1 INR
    premium = max(20, min(150, score * 1.5))
    
    return {
        "risk_score": score,
        "premium_amount_inr": round(premium, 2),
        "primary_risk_factor": "RAIN" if rainfall_mm > 20 else ("HEAT" if weather_temp > 40 else "AQI")
    }

def detect_fraud_anomaly(gps_lat: float, gps_lon: float, claim_frequency_weekly: int) -> dict:
    # Mimics an IsolationForest Isolation score
    is_fraud = False
    fraud_score = 0.1
    reason = "None"
    
    if claim_frequency_weekly > 3:
        is_fraud = True
        fraud_score = 0.85
        reason = "Abnormal claim frequency"
        
    # Example: Impossible GPS coordinates or static mock location
    if gps_lat == 0.0 and gps_lon == 0.0:
        is_fraud = True
        fraud_score = 0.99
        reason = "GPS Spoofing / Null Location"

    return {
        "is_fraud": is_fraud,
        "fraud_score": fraud_score,
        "flag_reason": reason
    }

app = FastAPI(title="GigCover AI Service", version="1.0")

class RiskRequest(BaseModel):
    user_id: int
    weather_temp: float
    rainfall_mm: float
    aqi: int
    location: str

class FraudRequest(BaseModel):
    user_id: int
    claim_id: int
    gps_lat: float
    gps_lon: float
    claim_frequency_weekly: int

@app.get("/")
def read_root():
    return {"status": "ok", "message": "GigCover AI Engine Running"}

@app.post("/predict-risk")
def calculate_risk(req: RiskRequest):
    """
    Predicts the risk score and calculates the dynamic premium for the week.
    Inputs: Weather forecast, location data.
    """
    result = predict_risk_score(req.weather_temp, req.rainfall_mm, req.aqi, req.location)
    return {
        "success": True,
        "data": {
            "user_id": req.user_id,
            "prediction": result
        }
    }

@app.post("/detect-fraud")
def check_claim_fraud(req: FraudRequest):
    """
    Detects potential fraud on a claim trigger.
    Inputs: GPS coordinates during event, historical claim frequency.
    Outputs: Anomaly Score and Fraud Boolean.
    """
    result = detect_fraud_anomaly(req.gps_lat, req.gps_lon, req.claim_frequency_weekly)
    return {
        "success": True,
        "data": {
            "claim_id": req.claim_id,
            "fraud_analysis": result
        }
    }
