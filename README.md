# AI Store Manager 🚀
> *"Your store has data. Your AI Store Manager turns it into decisions."*

**AI Store Manager** is a production-grade full-stack web application that acts as an **AI employee/manager for online sellers**. 

Rather than merely presenting charts and tables, AI Store Manager operates on a 4-step decision paradigm:
```
Store Data ➔ AI Analysis ➔ Detect Problems ➔ Find Causes ➔ Generate Recommendations ➔ Seller Takes Action
```

---

## 🌟 Key Innovations & Features

### 1. ☀️ Proactive Daily Store Briefing
Acts like a dedicated AI employee providing your morning briefing with 4 prioritized items:
* 🚨 **Restock Risk**: Wireless Earbuds ANC (2.2 days remaining)
* ⚠️ **Sales Investigation**: Black Running Shoes (-23% sales drop)
* ⭐ **Customer Voice**: Sizing complaints spike (+32% in 30 days)
* 📈 **Growth Opportunity**: Smart Watch Pro (+31% momentum with ready stock)

### 2. 🛡️ 360° AI Store Health Diagnostic (82/100)
Composite health score broken down into 5 critical dimensions:
* **Sales Performance**: 87/100
* **Customer Satisfaction**: 79/100
* **Inventory Health**: 91/100
* **Pricing Competitiveness**: 76/100
* **Product Performance**: 83/100
Accompanied by an explainable AI narrative diagnosis.

### 3. 🚨 AI Problem ➔ Cause ➔ Recommendation Alerts
Real-time anomaly monitoring with multi-factor root cause correlation:
* **Problem**: Black Running Shoes sales fell 23%.
* **Root Causes**: Competitor price cut (-12%), surge in negative sizing reviews (+32%), conversion drop (4.2% ➔ 3.1%).
* **Actionable Recommendations**: Test price ₹2,149–₹2,199 + publish size guide.
* **Interactive 1-Click Execution**: Apply price adjustment with live UI state update.

### 4. ⭐ Customer Voice & Review Intelligence
Analyzes 150+ verified customer reviews into aspect clusters:
* **Sentiment Ratio**: 76% Positive, 14% Neutral, 10% Negative
* **Emerging Issue**: ⚠️ Sizing complaints up 32% in Footwear
* **Aspect breakdown**: Comfort (94% Pos), Design (91% Pos), Battery (89% Pos), Sizing (18% Pos)

### 5. 📦 Inventory Velocity & Stockout Runway Forecasting
* Calculates exact depletion runways based on daily sales velocity.
* Highlights imminent stockouts (e.g. Wireless Earbuds ANC with 2.2 days left).
* Interactive Stock Burndown Curve with 1-click Restock Purchase Order simulator.

### 6. 💰 Pricing Competitiveness & Elasticity Matrix
* Real-time price gap benchmarking against competitor averages (FleetRun, AcroFit, NovaTech).
* Safe price elasticity test recommendations with estimated conversion recovery.

### 7. 📢 Marketing Opportunities & AI Ad Campaign Generator
* Identifies high-margin, trending products with ready stock (Smart Watch Pro).
* Generates full marketing kits: Promotional hooks, Instagram caption with hashtags, Google/Meta ad headlines, email copy, and discount codes.

### 8. 🤖 "Ask your AI Manager" Conversational Co-Pilot
Interactive assistant answering complex questions using live store data:
* *"Why did my sales drop this week?"*
* *"Which products should I promote?"*
* *"Which products are at risk of running out?"*
* *"What are customers complaining about?"*
* *"Should I reduce the price of my running shoes?"*
* *"Give me today's priorities."*

---

## 🏆 3-Minute Hackathon Demo Flow

1. **Step 1 — Store Health**: Open dashboard to show **Store Health (82/100)** and morning briefing.
2. **Step 2 — Spot Alert**: Point to the 🚨 **"Black Running Shoes sales dropped 23%"** alert.
3. **Step 3 — Investigate Root Causes**: Click alert to reveal the multi-factor diagnostic (Competitor price ₹200 lower, sizing complaints up 18%, conversion drop from 4.2% → 3.1%).
4. **Step 4 — Take Action**: Click **"Apply Recommended Price ₹2,199"** and observe live toast feedback.
5. **Step 5 — Customer Voice**: Open **Customer Voice** tab to demonstrate the **32% sizing complaint spike**.
6. **Step 6 — Inventory Runway**: Open **Inventory** tab to view Wireless Earbuds reaching stockout in 2.2 days and trigger a restock PO.
7. **Step 7 — AI Manager Co-pilot**: Open **AI Manager Chat** and ask *"What should I focus on today?"* to get prioritized action recommendations.
8. **Step 8 — Campaign Generator**: Open **Marketing** tab and generate complete ad copy for **Smart Watch Pro**.

---

## 🛠️ Architecture & Tech Stack

```
ai-store-manager/
├── backend/                  # FastAPI Multi-Agent Backend
│   ├── agents/
│   │   ├── manager_agent.py   # Synthesizer, Health Score, Briefing, Chat Co-pilot
│   │   ├── pricing_agent.py   # Competitor gap & Elasticity engine
│   │   ├── review_agent.py    # Sentiment & Emerging issue topic clustering
│   │   ├── inventory_agent.py # Velocity & Stockout runway projection
│   │   └── marketing_agent.py # Promotion scoring & Campaign copy generator
│   ├── data_store.py          # 28 Seed Products, 150+ Reviews, 30-Day Metrics
│   ├── models.py              # Pydantic data schemas
│   ├── main.py                # REST API Gateway
│   └── tests/test_api.py      # Automated endpoint tests (pytest)
│
└── frontend/                 # React 19 + Vite + TypeScript Frontend
    ├── src/
    │   ├── components/        # Navbar, Sidebar, KPICards, Briefing, Alerts, Modals
    │   ├── pages/             # Dashboard, Products, Reviews, Inventory, Pricing, Marketing, Chat
    │   ├── services/api.ts    # REST Client
    │   └── types/index.ts     # TypeScript Interfaces
    └── tailwind.config.js     # Custom design system tokens
```

---

## 🚀 Local Setup & Quickstart

### Prerequisites
* **Node.js**: v18+ (tested on v24.19)
* **Python**: v3.10+ (tested on v3.12)

### 1. Start the Backend API (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
*Backend runs on: `http://127.0.0.1:8000` (API Docs at `http://127.0.0.1:8000/docs`)*

### 2. Start the Frontend (Vite + React)
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on: `http://localhost:5173`*

### 3. Run Automated Tests
```bash
cd backend
pytest tests/test_api.py
```

---

## 🔑 Environment Variables (Optional)
To enable real Gemini LLM responses for the chat assistant, create a `.env` file inside `backend/`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
*(If no API key is provided, the application automatically uses its built-in expert reasoning engine to ensure 100% demo reliability offline).*
