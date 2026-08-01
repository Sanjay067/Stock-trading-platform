import React, { useState, useEffect, useCallback } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { RefreshCw } from 'lucide-react';
import axios from 'axios';

export default function StockChart({ selectedStock, onBuyStock, onSellStock }) {
  const symbol = selectedStock ? selectedStock.symbol : 'INFY';
  const [chartData, setChartData] = useState([]);
  const [timeframe, setTimeframe] = useState('1D');
  const [loading, setLoading] = useState(false);

  const fetchChartData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:3002/api/chart/${symbol}`);
      setChartData(res.data);
    } catch (err) {
      console.error("Error fetching chart data", err);
    } finally {
      setLoading(false);
    }
  }, [symbol]);

  useEffect(() => {
    fetchChartData();
  }, [fetchChartData, timeframe]);

  const stockInfo = selectedStock || {
    symbol: "INFY",
    name: "Infosys Ltd.",
    exchange: "NSE",
    price: 1540.50,
    change: 12.30,
    net: "+0.80%",
    isUp: true,
    high: 1555.00,
    low: 1530.00,
    open: 1535.00,
    prevClose: 1528.20
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1100px' }}>
      {/* Chart Header Bar */}
      <div style={styles.chartHeader}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#222' }}>{stockInfo.symbol}</h2>
            <span style={{ fontSize: '11px', color: '#666', border: '1px solid #ddd', padding: '1px 6px', borderRadius: '3px' }}>
              {stockInfo.exchange}
            </span>
            <span style={{ fontSize: '12px', color: '#777' }}>{stockInfo.name}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
            <span style={{ fontSize: '22px', fontWeight: 700, color: stockInfo.isUp ? '#26a69a' : '#ef5350' }}>
              ₹{stockInfo.price.toFixed(2)}
            </span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: stockInfo.isUp ? '#26a69a' : '#ef5350' }}>
              {stockInfo.isUp ? '+' : ''}{stockInfo.change.toFixed(2)} ({stockInfo.net})
            </span>
          </div>
        </div>

        {/* Action Buttons & Timeframe Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={styles.buyBtn} onClick={() => onBuyStock(stockInfo)}>BUY (B)</button>
            <button style={styles.sellBtn} onClick={() => onSellStock(stockInfo)}>SELL (S)</button>
          </div>

          <div style={styles.timeframeTabs}>
            {['1D', '1W', '1M', '1Y'].map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                style={timeframe === tf ? styles.activeTf : styles.tfBtn}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* OHLC Snapshot */}
      <div style={styles.ohlcRow}>
        <div style={styles.ohlcItem}><span>Open:</span> <strong>₹{stockInfo.open.toFixed(2)}</strong></div>
        <div style={styles.ohlcItem}><span>High:</span> <strong>₹{stockInfo.high.toFixed(2)}</strong></div>
        <div style={styles.ohlcItem}><span>Low:</span> <strong>₹{stockInfo.low.toFixed(2)}</strong></div>
        <div style={styles.ohlcItem}><span>Prev. Close:</span> <strong>₹{stockInfo.prevClose.toFixed(2)}</strong></div>
      </div>

      {/* Main Chart Area */}
      <div style={styles.chartCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#555' }}>Intraday Tick & Price Movement Chart</h4>
          <button style={styles.refreshBtn} onClick={fetchChartData}>
            <RefreshCw size={12} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>

        <div style={{ height: '320px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={stockInfo.isUp ? '#26a69a' : '#ef5350'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={stockInfo.isUp ? '#26a69a' : '#ef5350'} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} stroke="#999" />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10 }} stroke="#999" orientation="right" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px', fontSize: '12px' }}
                formatter={(val) => [`₹${val.toFixed(2)}`, 'Price']}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke={stockInfo.isUp ? '#26a69a' : '#ef5350'}
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#chartGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Volume Subchart */}
        <div style={{ height: '80px', width: '100%', marginTop: '10px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
              <Bar dataKey="volume" fill="#b0bec5" opacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const styles = {
  chartHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '6px 6px 0 0',
    padding: '20px'
  },
  buyBtn: {
    backgroundColor: '#387ed1',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 20px',
    fontWeight: '700',
    fontSize: '12px',
    cursor: 'pointer'
  },
  sellBtn: {
    backgroundColor: '#ff9800',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 20px',
    fontWeight: '700',
    fontSize: '12px',
    cursor: 'pointer'
  },
  timeframeTabs: {
    display: 'flex',
    backgroundColor: '#f5f5f5',
    borderRadius: '4px',
    padding: '2px'
  },
  tfBtn: {
    border: 'none',
    background: 'none',
    padding: '4px 10px',
    fontSize: '11px',
    color: '#666',
    cursor: 'pointer'
  },
  activeTf: {
    border: 'none',
    backgroundColor: '#fff',
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#387ed1',
    borderRadius: '3px',
    cursor: 'pointer',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  ohlcRow: {
    display: 'flex',
    justifyContent: 'space-around',
    backgroundColor: '#fafafa',
    borderLeft: '1px solid #e0e0e0',
    borderRight: '1px solid #e0e0e0',
    borderBottom: '1px solid #e0e0e0',
    padding: '10px',
    fontSize: '12px',
    color: '#555'
  },
  ohlcItem: {
    display: 'flex',
    gap: '6px'
  },
  chartCard: {
    backgroundColor: '#fff',
    borderLeft: '1px solid #e0e0e0',
    borderRight: '1px solid #e0e0e0',
    borderBottom: '1px solid #e0e0e0',
    borderRadius: '0 0 6px 6px',
    padding: '20px'
  },
  refreshBtn: {
    background: 'none',
    border: '1px solid #eee',
    borderRadius: '3px',
    padding: '4px 8px',
    fontSize: '11px',
    color: '#666',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  }
};
