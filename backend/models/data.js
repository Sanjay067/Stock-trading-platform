// Initial mock data store for Zerodha Trading Platform

export let stocks = [
  { symbol: "INFY", name: "Infosys Ltd.", exchange: "NSE", price: 1540.50, change: 12.30, net: "+0.80%", isUp: true, high: 1555.00, low: 1530.00, open: 1535.00, prevClose: 1528.20, volume: "12.4M" },
  { symbol: "TCS", name: "Tata Consultancy Services", exchange: "NSE", price: 3820.00, change: -24.50, net: "-0.64%", isUp: false, high: 3860.00, low: 3810.00, open: 3850.00, prevClose: 3844.50, volume: "8.2M" },
  { symbol: "RELIANCE", name: "Reliance Industries Ltd.", exchange: "NSE", price: 2945.75, change: 34.20, net: "+1.17%", isUp: true, high: 2960.00, low: 2915.00, open: 2920.00, prevClose: 2911.55, volume: "18.9M" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd.", exchange: "NSE", price: 1610.00, change: -8.40, net: "-0.52%", isUp: false, high: 1625.00, low: 1602.00, open: 1620.00, prevClose: 1618.40, volume: "15.1M" },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd.", exchange: "NSE", price: 985.60, change: 18.90, net: "+1.95%", isUp: true, high: 994.00, low: 968.00, open: 970.00, prevClose: 966.70, volume: "22.3M" },
  { symbol: "WIPRO", name: "Wipro Ltd.", exchange: "NSE", price: 462.30, change: 2.10, net: "+0.46%", isUp: true, high: 468.00, low: 458.00, open: 460.00, prevClose: 460.20, volume: "9.7M" },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd.", exchange: "NSE", price: 1120.40, change: -4.10, net: "-0.36%", isUp: false, high: 1132.00, low: 1115.00, open: 1128.00, prevClose: 1124.50, volume: "11.6M" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd.", exchange: "NSE", price: 1340.00, change: 15.60, net: "+1.18%", isUp: true, high: 1352.00, low: 1324.00, open: 1328.00, prevClose: 1324.40, volume: "7.8M" },
  { symbol: "SBIN", name: "State Bank of India", exchange: "NSE", price: 845.20, change: 9.30, net: "+1.11%", isUp: true, high: 852.00, low: 836.00, open: 838.00, prevClose: 835.90, volume: "14.2M" },
  { symbol: "ITC", name: "ITC Ltd.", exchange: "NSE", price: 492.80, change: -1.20, net: "-0.24%", isUp: false, high: 496.00, low: 490.00, open: 494.00, prevClose: 494.00, volume: "16.5M" }
];

export let holdings = [
  { id: "h1", symbol: "INFY", name: "Infosys Ltd.", qty: 15, avgPrice: 1420.00, price: 1540.50, pnl: 1807.50, net: "+8.49%", dayChange: "+0.80%", isUp: true },
  { id: "h2", symbol: "RELIANCE", name: "Reliance Industries", qty: 10, avgPrice: 2750.00, price: 2945.75, pnl: 1957.50, net: "+7.12%", dayChange: "+1.17%", isUp: true },
  { id: "h3", symbol: "TCS", name: "Tata Consultancy Services", qty: 5, avgPrice: 3900.00, price: 3820.00, pnl: -400.00, net: "-2.05%", dayChange: "-0.64%", isUp: false },
  { id: "h4", symbol: "TATAMOTORS", name: "Tata Motors Ltd.", qty: 25, avgPrice: 910.00, price: 985.60, pnl: 1890.00, net: "+8.31%", dayChange: "+1.95%", isUp: true }
];

export let positions = [
  { id: "p1", symbol: "HDFCBANK", name: "HDFC Bank", product: "MIS", qty: 50, avgPrice: 1615.00, price: 1610.00, pnl: -250.00, net: "-0.31%", isUp: false },
  { id: "p2", symbol: "SBIN", name: "State Bank of India", product: "MIS", qty: 100, avgPrice: 838.00, price: 845.20, pnl: 720.00, net: "+0.86%", isUp: true }
];

export let orders = [
  { id: "ORD-9821", time: "10:14:22", type: "BUY", symbol: "INFY", product: "CNC", qty: 15, price: 1420.00, status: "COMPLETE", orderType: "LIMIT" },
  { id: "ORD-9822", time: "11:05:40", type: "BUY", symbol: "RELIANCE", product: "CNC", qty: 10, price: 2750.00, status: "COMPLETE", orderType: "MARKET" },
  { id: "ORD-9823", time: "12:30:15", type: "BUY", symbol: "HDFCBANK", product: "MIS", qty: 50, price: 1615.00, status: "COMPLETE", orderType: "MARKET" },
  { id: "ORD-9824", time: "13:45:00", type: "SELL", symbol: "WIPRO", product: "CNC", qty: 20, price: 470.00, status: "CANCELLED", orderType: "LIMIT" }
];

export let funds = {
  availableMargin: 174250.00,
  usedMargin: 25750.00,
  availableCash: 174250.00,
  openingBalance: 200000.00,
  payin: 0.00,
  span: 18200.00,
  delivery: 7550.00
};

// Generate realistic mock chart data for a stock symbol
export function generateChartData(symbol, pointsCount = 40) {
  const stock = stocks.find(s => s.symbol === symbol) || stocks[0];
  let basePrice = stock.price * 0.94;
  const data = [];
  
  const now = new Date();
  for (let i = pointsCount; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 15 * 60 * 1000);
    const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const randomDelta = (Math.random() - 0.48) * (stock.price * 0.008);
    basePrice = Math.max(stock.price * 0.85, Math.min(stock.price * 1.15, basePrice + randomDelta));
    
    const open = basePrice;
    const high = open + Math.random() * (stock.price * 0.005);
    const low = open - Math.random() * (stock.price * 0.005);
    const close = low + Math.random() * (high - low);
    const volume = Math.floor(10000 + Math.random() * 50000);
    
    data.push({
      time: timeStr,
      price: Number(close.toFixed(2)),
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: volume
    });
  }
  return data;
}
