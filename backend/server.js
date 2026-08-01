import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './routes/api.js';
import { stocks, holdings, positions } from './models/data.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Main API Route
app.use('/api', apiRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});

// Live Stock Price Tick Simulation Engine
setInterval(() => {
  stocks.forEach(stock => {
    // Small random fluctuation (-0.3% to +0.3%)
    const pctChange = (Math.random() - 0.49) * 0.006;
    const oldPrice = stock.price;
    const newPrice = Math.max(10, Number((oldPrice * (1 + pctChange)).toFixed(2)));
    
    stock.price = newPrice;
    const diff = Number((newPrice - stock.prevClose).toFixed(2));
    stock.change = diff;
    stock.isUp = diff >= 0;
    const pct = ((diff / stock.prevClose) * 100).toFixed(2);
    stock.net = `${diff >= 0 ? '+' : ''}${pct}%`;

    if (newPrice > stock.high) stock.high = newPrice;
    if (newPrice < stock.low) stock.low = newPrice;

    // Update prices in Holdings & Positions live
    holdings.forEach(h => {
      if (h.symbol === stock.symbol) {
        h.price = newPrice;
        h.pnl = Number(((newPrice - h.avgPrice) * h.qty).toFixed(2));
        const netPct = (((newPrice - h.avgPrice) / h.avgPrice) * 100).toFixed(2);
        h.net = `${netPct >= 0 ? '+' : ''}${netPct}%`;
        h.isUp = h.pnl >= 0;
      }
    });

    positions.forEach(p => {
      if (p.symbol === stock.symbol) {
        p.price = newPrice;
        p.pnl = Number(((newPrice - p.avgPrice) * p.qty).toFixed(2));
        const netPct = (((newPrice - p.avgPrice) / p.avgPrice) * 100).toFixed(2);
        p.net = `${netPct >= 0 ? '+' : ''}${netPct}%`;
        p.isUp = p.pnl >= 0;
      }
    });
  });
}, 3000);

app.listen(PORT, () => {
  console.log(`Zerodha Backend API Server listening on http://localhost:${PORT}`);
});
