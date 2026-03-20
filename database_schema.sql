-- ==========================================
-- GIGCOVER: DATABASE SCHEMA & ER DIAGRAM
-- ==========================================

/*
  ER DIAGRAM (TEXTUAL REPRESENTATION)
  -----------------------------------
  
  [Users] 1 -----> * [Policies]
     |                   |
     |                   v
     +-----------> * [Claims] <---- 1 [Transactions]
     |
     +-----------> * [RiskData]

  Relationships:
  - Users to Policies (One-to-Many): A worker can have many weekly policies over time.
  - Policies to Claims (One-to-Many): A policy can have multiple partial payout claims.
  - Claims to Transactions (One-to-One): A successful claim generates a payout transaction.
  - Users to RiskData (One-to-Many): AI assesses risk profile logs per user periodically.
*/

CREATE DATABASE IF NOT EXISTS gigcover_db;
USE gigcover_db;

-- 1. USERS TABLE
CREATE TABLE Users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('WORKER', 'ADMIN') DEFAULT 'WORKER',
    current_zone VARCHAR(50),      -- e.g., 'Koramangala, BLR'
    wallet_balance DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. RISK_DATA TABLE (Stores historical AI features for pricing)
CREATE TABLE RiskData (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    week_start_date DATE NOT NULL,
    predicted_risk_score DECIMAL(5, 2), -- AI generated score (0 to 100)
    avg_rainfall_forecast DECIMAL(5, 2),
    avg_aqi_forecast INT,
    heatwave_probability DECIMAL(5, 2),
    is_fraud_flagged BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(id)
);

-- 3. POLICIES TABLE (Weekly coverage)
CREATE TABLE Policies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    policy_code VARCHAR(50) UNIQUE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    premium_amount DECIMAL(10, 2) NOT NULL, -- Dynamic week cost
    max_coverage DECIMAL(10, 2) NOT NULL,
    status ENUM('ACTIVE', 'EXPIRED', 'CANCELED') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(id)
);

-- 4. CLAIMS TABLE (Auto-triggered events)
CREATE TABLE Claims (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    policy_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    trigger_event_type ENUM('HEAVY_RAIN', 'EXTREME_AQI', 'CURFEW') NOT NULL,
    event_value VARCHAR(50) NOT NULL, -- e.g., '60mm', '450 AQI'
    payout_amount DECIMAL(10, 2) NOT NULL,
    claim_status ENUM('PENDING', 'APPROVED', 'REJECTED_FRAUD') DEFAULT 'PENDING',
    fraud_score DECIMAL(5, 2), -- from Python anomaly detection
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (policy_id) REFERENCES Policies(id),
    FOREIGN KEY (user_id) REFERENCES Users(id)
);

-- 5. TRANSACTIONS TABLE
CREATE TABLE Transactions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    claim_id BIGINT NULL,
    ref_id VARCHAR(100) UNIQUE NOT NULL, -- Razorpay Ref
    amount DECIMAL(10, 2) NOT NULL,
    type ENUM('PREMIUM_PAYMENT', 'CLAIM_PAYOUT') NOT NULL,
    status ENUM('SUCCESS', 'FAILED') DEFAULT 'SUCCESS',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(id),
    FOREIGN KEY (claim_id) REFERENCES Claims(id)
);
