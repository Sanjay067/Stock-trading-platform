import { Router } from "express";
import { v4 as uuidv4 } from 'uuid';
import { stocks, holdings, positions, orders, funds, generateChartData } from '../models/data.js';

const router = Router();

// User Profile
router.get('/user/profile', (req, res) => {
  res.json({
    clientId: "AB1234",
    name: "Sanjay Gowda",
    email: "sanjay@zerodha.clone",
    accountType: "Equity & F&O",
    brokeragePlan: "Zero Brokerage Equity Delivery"
  });
});

// Master Stocks List / Live Watchlist Data
router.get('/stocks', (req, res) => {
  res.json(stocks);
});

// Search stocks
router.get('/stocks/search', (req, res) => {
  const query = (req.query.q || '').toLowerCase();
  const filtered = stocks.filter(s => 
    s.symbol.toLowerCase().includes(query) || 
    s.name.toLowerCase().includes(query)
  );
  res.json(filtered);
});

// User Holdings
router.get('/holdings', (req, res) => {
  res.json(holdings);
});

// User Positions
router.get('/positions', (req, res) => {
  res.json(positions);
});

// User Orders
router.get('/orders', (req, res) => {
  res.json(orders);
});

// User Funds
router.get('/funds', (req, res) => {
  res.json(funds);
});

// Add / Withdraw Funds
router.post('/funds/update', (req, res) => {
  const { amount, type } = req.body;
  const numAmount = parseFloat(amount);

  if (isNaN(numAmount) || numAmount <= 0) {
    return res.status(400).json({ error: "Invalid amount specified" });
  }

  if (type === 'ADD') {
    funds.availableMargin += numAmount;
    funds.availableCash += numAmount;
    return res.json({ message: `Successfully added ₹${numAmount.toLocaleString('en-IN')}`, funds });
  } else if (type === 'WITHDRAW') {
    if (numAmount > funds.availableMargin) {
      return res.status(400).json({ error: "Insufficient margin for withdrawal" });
    }
    funds.availableMargin -= numAmount;
    funds.availableCash -= numAmount;
    return res.json({ message: `Successfully withdrew ₹${numAmount.toLocaleString('en-IN')}`, funds });
  }

  res.status(400).json({ error: "Invalid action" });
});

// Chart data by symbol
router.get('/chart/:symbol', (req, res) => {
  const { symbol } = req.params;
  const chartData = generateChartData(symbol.toUpperCase());
  res.json(chartData);
});

// Place Buy / Sell Order
router.post('/orders/place', (req, res) => {
  const { symbol, qty, price, orderType, action, product } = req.body;
  
  const numQty = parseInt(qty, 10);
  const numPrice = parseFloat(price);

  if (!symbol || !numQty || numQty <= 0 || isNaN(numPrice)) {
    return res.status(400).json({ error: "Invalid order parameters" });
  }

  const totalCost = numQty * numPrice;

  if (action === 'BUY' && totalCost > funds.availableMargin) {
    return res.status(400).json({ error: "Margin exceeded! Insufficient funds available." });
  }

  // Create new order record
  const now = new Date();
  const timeStr = now.toLocaleTimeString();
  const newOrder = {
    id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    time: timeStr,
    type: action,
    symbol: symbol.toUpperCase(),
    product: product || "CNC",
    qty: numQty,
    price: numPrice,
    status: "COMPLETE",
    orderType: orderType || "MARKET"
  };

  orders.unshift(newOrder);

  // Update funds & holdings / positions
  if (action === 'BUY') {
    funds.availableMargin -= totalCost;
    funds.usedMargin += totalCost;

    if (product === 'CNC') {
      const existingHolding = holdings.find(h => h.symbol === symbol.toUpperCase());
      if (existingHolding) {
        const totalQty = existingHolding.qty + numQty;
        const totalVal = (existingHolding.avgPrice * existingHolding.qty) + totalCost;
        existingHolding.qty = totalQty;
        existingHolding.avgPrice = Number((totalVal / totalQty).toFixed(2));
      } else {
        const stockInfo = stocks.find(s => s.symbol === symbol.toUpperCase());
        holdings.push({
          id: `h-${Date.now()}`,
          symbol: symbol.toUpperCase(),
          name: stockInfo ? stockInfo.name : symbol,
          qty: numQty,
          avgPrice: numPrice,
          price: numPrice,
          pnl: 0,
          net: "0.00%",
          dayChange: "+0.00%",
          isUp: true
        });
      }
    } else {
      // MIS (Position)
      const existingPosition = positions.find(p => p.symbol === symbol.toUpperCase());
      if (existingPosition) {
        existingPosition.qty += numQty;
      } else {
        const stockInfo = stocks.find(s => s.symbol === symbol.toUpperCase());
        positions.push({
          id: `p-${Date.now()}`,
          symbol: symbol.toUpperCase(),
          name: stockInfo ? stockInfo.name : symbol,
          product: "MIS",
          qty: numQty,
          avgPrice: numPrice,
          price: numPrice,
          pnl: 0,
          net: "0.00%",
          isUp: true
        });
      }
    }
  } else if (action === 'SELL') {
    funds.availableMargin += totalCost;

    if (product === 'CNC') {
      const holdingIndex = holdings.findIndex(h => h.symbol === symbol.toUpperCase());
      if (holdingIndex !== -1) {
        if (holdings[holdingIndex].qty <= numQty) {
          holdings.splice(holdingIndex, 1);
        } else {
          holdings[holdingIndex].qty -= numQty;
        }
      }
    } else {
      const posIndex = positions.findIndex(p => p.symbol === symbol.toUpperCase());
      if (posIndex !== -1) {
        if (positions[posIndex].qty <= numQty) {
          positions.splice(posIndex, 1);
        } else {
          positions[posIndex].qty -= numQty;
        }
      }
    }
  }

  res.json({
    message: `${action} order placed successfully for ${numQty} shares of ${symbol.toUpperCase()}`,
    order: newOrder
  });
});

// Cancel open order
router.post('/orders/cancel', (req, res) => {
  const { orderId } = req.body;
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  if (order.status !== 'OPEN') {
    return res.status(400).json({ error: "Only OPEN orders can be cancelled" });
  }

  order.status = 'CANCELLED';
  res.json({ message: `Order ${orderId} cancelled`, order });
});

export default router;
