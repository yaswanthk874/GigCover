# GigCover: AI-Powered Parametric Insurance for India's Gig Economy

## 📌 Problem Statement
Delivery partners (Zomato, Swiggy, Zepto) lose significant daily earnings due to external disruptions—heavy rains, extreme heatwaves, severe pollution, or curfews. Traditional insurance covers health or accidents, but NO platform exclusively insures **income loss** due to environmental factors.

## 🎯 Solution
**GigCover** is a fully automated parametric insurance platform that predicts weekly risk using AI and automatically triggers payouts when adverse conditions are met. 
- **NO Claim Filing**: System auto-detects events (e.g., Rainfall > 50mm) and pays out instantly.
- **Dynamic Pricing**: Weekly premiums adapt to predicted weather and location risk.
- **Strictly Income Protection**: Tailored perfectly for the gig worker's daily reality.

---

## 🛠 Tech Stack
- **Frontend**: React (Vite + Tailwind CSS), Recharts for graphs.
- **Backend (Core APIs)**: Spring Boot (Java), Spring Security (JWT).
- **AI/ML Service**: Python (FastAPI/Flask), Scikit-Learn (RandomForest, IsolationForest).
- **Database**: MySQL.
- **External Apis**: OpenWeatherMap API, Razorpay Mock API (Test Mode).

---

## 🏗 Architecture
Our microservices architecture ensures high availability and scalability:
1. **User Auth Service**: Manages gig worker registration and JWT generation.
2. **Policy Management Service**: Handles active weekly policies.
3. **AI Risk Engine**: Calculates risk score -> dynamic premium. Detects anomalies for fraud prevention.
4. **Automated Claims Service**: Cron jobs monitor weather/API triggers -> auto-approves -> mocked instant payout.

---

## 🌟 Key Features & Innovations
- **Auto-Trigger Claim Engine**: Event (AQI > 400) -> API Trigger -> Claim creation & Payout.
- **AI Fraud Detection System**: Flags duplicate claims or spoofed GPS logs using Anomaly Detection.
- **Gamified "Safe Rider" Rewards**: Earn points for safe driving days, redeemable for premium discounts (Extra Innovation).
- **Smart Shift Recommendations**: Based on risk history, recommends optimal zones/hours to work (Extra Innovation).
- **Real-Time Risk Heatmap**: Admin dashboard visuals.

---

## 🚀 Getting Started

### 1. AI Service (Python)
```bash
cd ai-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Backend (Spring Boot)
Ensure MySQL is running. Update `application.properties` with DB credentials.
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### 3. Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

## 📈 Demo API Examples
- **Risk Score Prediction**: `POST /ai/predict-risk` -> returns premium tier.
- **Get Weather Triggers**: `GET /api/v1/claims/check-triggers` -> runs the parametric engine.

---
_Built for the Next-Gen Gig Economy. 🚀_
