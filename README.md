# 🌾 KishanMitre — Smart Crop Price & Mandi Intelligence

> **"Sell at the right time. Sell at the right mandi."**

**KishanMitre** is a farmer-first agricultural market intelligence platform built as a **Smart India Hackathon (SIH)** prototype. It combines simulated 90-day crop-price history, demo forecasting, cross-mandi net-return comparison, transport cost optimization, market anomaly alerts, full English/Hindi bilingual support, and a rule-based conversational assistant into one clean, responsive dashboard.

> **Disclaimer:** All crop prices, forecasts, demand indicators, weather suitability notes, alerts, and assistant responses in this prototype use **simulated demo data** for presentation and hackathon evaluation purposes. They are **not** live government mandi prices, verified AI predictions, or financial/trading advice.

---

## 🎯 Project Objective

Farmers often sell immediately after harvest due to limited visibility into price trends, nearby mandi rates, and transport deductions. KishanMitre helps farmers answer four core decisions:

1. **What crop** insights should I track?
2. **When** should I consider selling (7 / 15 / 30-day demo horizon)?
3. **Where** should I sell after deducting transport costs?
4. **How** can I maximize estimated net returns per quintal?

---

## ✨ Key Features

- **Interactive Farmer Dashboard** — Filter by Crop, State, District, Mandi, and Forecast Horizon (7 / 15 / 30 days) with cascading dropdowns and dynamic API-backed updates.
- **90-Day Price & Demand Trend Engine** — Interactive Chart.js dual-axis visualization showing observed historical prices, demo forecast curve, and demand index.
- **Demo Price Predictor** — Short-term simulated forecasts with percentage change, `HOLD` / `SELL SOON` / `SELL NOW` guidance, decision window, and market alerts (modular service ready for a real ML model).
- **Cross-Mandi Net Return Comparison** — Ranked table comparing gross price, estimated transport cost, distance, and net price (`Net Price = Crop Price − Transport Cost`), highlighting the best-value mandi.
- **Transport Cost Optimizer** — Interactive calculator taking quantity (quintals), trip cost, distance, and optional handling/other charges to compute gross value, total expenses, net profit, and net return per quintal.
- **Market Anomaly Alerts** — Simulated alerts for sudden price spikes/drops, high arrivals, weak demand, and unusual price variation with severity badges and bilingual messages.
- **Full Bilingual Support (EN / HI)** — One-click toggle that translates navigation, hero, stats, selectors, metrics, charts, forecast panel, mandi table, transport calculator, modules, alerts, footer, and AI Assistant between English and Hindi.
- **KishanMitre AI Assistant** — Rule-based bilingual farmer chatbot with suggested prompts, Enter-to-send, session chat history, and contextual answers using current crop/location data (modular service ready for a live LLM API).
- **MongoDB + Zero-Config Demo Fallback** — Connects via Mongoose when `MONGO_URI` is provided, and seamlessly runs in demo mode if MongoDB is not configured or unavailable.

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, JavaScript (ES6+), Tailwind CSS (CDN), Chart.js (CDN), Lucide Icons (CDN) |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose (optional — built-in demo-data fallback) |
| Tooling | dotenv, cors, nodemon, Fetch API |

---

## 📁 Folder Structure

```text
KishanMitre/
├── frontend/
│   ├── index.html
│   ├── css/
│   │   ├── style.css
│   │   ├── dashboard.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── app.js
│   │   ├── api.js
│   │   ├── dashboard.js
│   │   ├── forecast.js
│   │   ├── mandi.js
│   │   ├── transport.js
│   │   ├── alerts.js
│   │   ├── assistant.js
│   │   └── language.js
│   └── assets/
│       ├── images/
│       │   └── hero-farm.svg
│       └── icons/
│           └── logo.svg
├── backend/
│   ├── server.js
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── Crop.js
│   │   ├── Mandi.js
│   │   └── PriceHistory.js
│   ├── routes/
│   │   ├── cropRoutes.js
│   │   ├── forecastRoutes.js
│   │   ├── mandiRoutes.js
│   │   ├── transportRoutes.js
│   │   ├── alertRoutes.js
│   │   └── assistantRoutes.js
│   ├── controllers/
│   │   ├── cropController.js
│   │   ├── forecastController.js
│   │   ├── mandiController.js
│   │   ├── transportController.js
│   │   ├── alertController.js
│   │   └── assistantController.js
│   ├── services/
│   │   ├── forecastService.js
│   │   ├── mandiService.js
│   │   ├── transportService.js
│   │   └── assistantService.js
│   └── data/
│       └── demoData.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

- **Node.js** `v18.0.0` or higher (recommended LTS)
- **npm** `v9+`
- **Visual Studio Code** (recommended editor)
- **MongoDB** (optional — not required to run in demo mode)

---

## 🚀 Installation & Running in VS Code

1. **Open the folder in VS Code:**
   - Launch VS Code → `File` → `Open Folder...` → select `KishanMitre/`.
2. **Open the integrated terminal** (`Ctrl + \``).
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Configure environment variables (optional):**
   ```bash
   cp .env.example .env
   ```
   On Windows PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
   Leave `MONGO_URI` blank to run in **demo mode**, or set it to your MongoDB connection string.
5. **Start the development server:**
   ```bash
   npm run dev
   ```
   Or start without nodemon:
   ```bash
   npm start
   ```
6. **Open in browser:**
   ```
   http://localhost:3000
   ```

Express serves both the REST API (`/api/*`) and the complete frontend static site from a single command.

---

## 🔌 API Endpoint Documentation

| Method | Endpoint | Description | Query / Body Params |
|--------|----------|-------------|---------------------|
| `GET` | `/api/health` | Server health, uptime, and DB/demo mode status | — |
| `GET` | `/api/crops` | List supported crops, states, districts, and mandis | — |
| `GET` | `/api/crops/:cropId/history` | 90-day simulated price & demand history + metrics | `?state=&district=&mandi=` |
| `GET` | `/api/forecast/:cropId` | Demo forecast series, predicted price, recommendation | `?days=7\|15\|30&state=&district=&mandi=` |
| `GET` | `/api/mandis` | List mandis optionally filtered by state/district | `?state=&district=` |
| `GET` | `/api/mandis/compare` | Rank nearby mandis by net return after transport cost | `?cropId=wheat&state=&district=&quantity=50` |
| `POST` | `/api/transport/calculate` | Calculate gross value, expenses, net profit & per-quintal return | `{ cropId, pricePerQuintal, quantity, tripCost, distance, otherCharges }` |
| `GET` | `/api/alerts` | List simulated anomaly alerts | `?cropId=&state=&district=` |
| `POST` | `/api/assistant/chat` | Bilingual farmer Q&A assistant (rule-based demo) | `{ message, language, cropId, state, district, mandi, horizon }` |

---

## 🗄️ Demo Data Explanation

All sample data lives centrally in [`backend/data/demoData.js`](backend/data/demoData.js), covering:
- **Crops:** Wheat (Gehun), Paddy (Dhan), Mustard (Sarson)
- **States:** Uttar Pradesh, Punjab, Haryana
- **Districts:** Ghaziabad, Meerut, Hapur, Ludhiana, Amritsar, Karnal, Hisar
- **Mandis:** Ghaziabad Mandi, Hapur Mandi, Meerut Mandi, Ludhiana Mandi, Amritsar Mandi, Karnal Mandi, Hisar Mandi

Historical series are generated deterministically per `(crop, mandi)` pair so trends, signals, and forecasts stay consistent across refreshes while still responding dynamically to every filter change.

---

## 🔮 Future Scope

- Integrate live government market feeds (e.g., AGMARKNET / e-NAM APIs).
- Replace the demo forecast engine with trained ML/time-series models (Prophet / LSTM / XGBoost).
- Connect a live weather API for hyper-local harvest & transport suitability.
- Integrate a grounded LLM API inside `backend/services/assistantService.js` (server-side only).
- Add SMS / WhatsApp price alerts and voice input in regional Indian languages.
- Add farmer accounts, saved mandis, and historical profit tracking using MongoDB.

---

## 🏆 Smart India Hackathon (SIH) — Team KishanMitre

- **Author:** Mausam Kumar
- **Project:** Smart India Hackathon — SIH Prototype

| # | Name | Role & Responsibilities |
|---|------|-------------------------|
| 1 | **Mausam Kumar** | Team Leader, Workflow Coordinator, Website Developer, Proposed Solution, Problem Solver |
| 2 | **Harsh Partap Singh Rajawat** | Main Idea & Team Coordinator, Project Ideation, Team Coordination, Problem Solving, Error Fixing |
| 3 | **Misthi Gupta** | PPT & Presentation, Presentation Design, Content Organization, Project Documentation |
| 4 | **Manya Gupta** | Website Research & Coordination, Website Research, Planning, Content Organization, Coordination |
| 5 | **Gaurav Saha** | Content Researcher, Information Research, Details Provider, Content & Resource Support |
| 6 | **Harsh Negi** | Content Research & Error Finder, Content Verification, Error Detection, Testing & Quality Improvement |
