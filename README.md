# Zerodha Stock Trading Platform Clone 📈🚀

A full-stack, state-of-the-art **Zerodha Stock Trading Platform Clone**, featuring the **Zerodha Marketing Landing Website**, the **Zerodha Kite Trading Dashboard**, and a **Node.js/Express REST API Backend Engine**.

---

## 🌟 Architecture Overview

The codebase is organized into three decoupled modules:

```
Stock-trading-platform/
├── backend/            # Express.js REST API server & live stock price tick engine
├── frontend/           # Zerodha Marketing & Landing Website (React)
└── dashboard/          # Zerodha Kite Web Trading App (React + Recharts)
```

---

## ✨ Features

### 1. ⚡ Zerodha Kite Web Trading App (`dashboard/`) - `http://localhost:3000`
- **Real-time Live Tickers**: Live streaming price quotes and point changes for **NIFTY 50** & **SENSEX** in top header.
- **Interactive Multi-Watchlists**:
  - Switch seamlessly between Watchlists 1 through 5.
  - Live price indicators (Green for bullish ticks, Red for bearish ticks).
  - Quick action buttons on hover: **BUY (B)**, **SELL (S)**, and **Chart View**.
  - Stock search across instruments.
- **Dashboard Summary Panel**: Account profile details, available equity margin, margin used, portfolio value snapshot, and active positions summary.
- **Portfolio Holdings**:
  - Breakdown of total investment, current market value, day's P&L, and net overall P&L percentage.
  - Instrument list with quantity, average cost, LTP, current value, and exit triggers.
- **Intraday Positions**: Intraday / F&O positions tracking with instant **Exit Position** action.
- **Orders History**: Log of executed, open, and cancelled orders with status tags.
- **Funds Management**: Detailed margin breakdown with interactive modals for **Add Funds** and **Withdraw Funds**.
- **Interactive Stock Chart**: Recharts candlestick/area charts with volume histograms, timeframe selectors (`1D`, `1W`, `1M`, `1Y`), OHLC metrics, and direct buy/sell triggers.
- **Trade Execution Modal**: Real-time pop-up modal for placing trades:
  - Toggle between **BUY** (Blue) and **SELL** (Orange).
  - Select between **Intraday (MIS)** and **Longterm (CNC)**.
  - Order price types: **Market** or **Limit**.
  - Auto-margin calculator based on current price and quantity.

### 2. 🌐 Zerodha Marketing & Landing Website (`frontend/`) - `http://localhost:3001`
- Modern, clean landing page matching Zerodha's brand identity.
- **Navigation Bar**: Logo, navigation links, and direct **Launch Kite App** CTA.
- **Hero Banner**: High-impact visuals, tagline ("Invest in everything"), and client trust statistics.
- **Product Ecosystem Showcase**: Dedicated feature cards for **Kite**, **Console**, **Coin**, **Varsity**, and **Sentinel**.
- **Pricing Model**: Highlights ₹0 brokerage for equity delivery & direct mutual funds, ₹20 flat rate for Intraday & F&O.
- **Support & Help Center**: Topic search bar, FAQ categories, and Demat account onboarding links.

### 3. ⚙️ Backend REST API Engine (`backend/`) - `http://localhost:3002`
- **Live Stock Simulation**: Background ticker engine generating realistic price fluctuations every 3 seconds across master instruments.
- **REST Endpoints**:
  - `GET /api/user/profile`: Client profile & margin info.
  - `GET /api/stocks`: Master stock tickers & live price data.
  - `GET /api/holdings`: User long-term holdings.
  - `GET /api/positions`: User active intraday positions.
  - `GET /api/orders`: Executed, open, and cancelled order log.
  - `POST /api/orders/place`: Trade execution engine (margin verification, fund deduction, portfolio update).
  - `POST /api/orders/cancel`: Cancel open limit orders.
  - `GET /api/funds` & `POST /api/funds/update`: Fund deposit & withdrawal engine.
  - `GET /api/chart/:symbol`: Stock price history & volume chart data generator.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- `npm` or `yarn` package manager

---

### Step 1: Start Backend API Engine

```bash
cd backend
npm install
npm start   # Runs on http://localhost:3002
# or npm run dev
```

---

### Step 2: Start Zerodha Marketing Website

Open a new terminal window:

```bash
cd frontend
npm install
npm start   # Runs on http://localhost:3001
# or npm run dev
```

---

### Step 3: Start Zerodha Kite Trading Dashboard

Open a third terminal window:

```bash
cd dashboard
npm install
npm start   # Runs on http://localhost:3000
# or npm run dev
```

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Landing** | React 18, Custom CSS, Lucide React Icons |
| **Kite Dashboard** | React 18, Recharts, Lucide React Icons, Axios |
| **Backend Service** | Node.js, Express.js, CORS, UUID |
| **Styling** | Vanilla CSS Tokens, Modern Typography (Inter), Responsive Layouts |

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
