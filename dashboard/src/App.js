import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Topbar from './components/Topbar';
import Watchlist from './components/Watchlist';
import DashboardHome from './components/DashboardHome';
import Holdings from './components/Holdings';
import Positions from './components/Positions';
import Orders from './components/Orders';
import Funds from './components/Funds';
import StockChart from './components/StockChart';
import OrderModal from './components/OrderModal';
import './App.css';

const API_BASE = 'http://localhost:3002/api';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState({ clientId: 'AB1234', name: 'Sanjay Gowda' });
  const [stocks, setStocks] = useState([
    { symbol: "INFY", name: "Infosys Ltd.", exchange: "NSE", price: 1540.50, change: 12.30, net: "+0.80%", isUp: true, high: 1555.00, low: 1530.00, open: 1535.00, prevClose: 1528.20 },
    { symbol: "TCS", name: "Tata Consultancy Services", exchange: "NSE", price: 3820.00, change: -24.50, net: "-0.64%", isUp: false, high: 3860.00, low: 3810.00, open: 3850.00, prevClose: 3844.50 },
    { symbol: "RELIANCE", name: "Reliance Industries Ltd.", exchange: "NSE", price: 2945.75, change: 34.20, net: "+1.17%", isUp: true, high: 2960.00, low: 2915.00, open: 2920.00, prevClose: 2911.55 },
    { symbol: "HDFCBANK", name: "HDFC Bank Ltd.", exchange: "NSE", price: 1610.00, change: -8.40, net: "-0.52%", isUp: false, high: 1625.00, low: 1602.00, open: 1620.00, prevClose: 1618.40 },
    { symbol: "TATAMOTORS", name: "Tata Motors Ltd.", exchange: "NSE", price: 985.60, change: 18.90, net: "+1.95%", isUp: true, high: 994.00, low: 968.00, open: 970.00, prevClose: 966.70 },
    { symbol: "WIPRO", name: "Wipro Ltd.", exchange: "NSE", price: 462.30, change: 2.10, net: "+0.46%", isUp: true, high: 468.00, low: 458.00, open: 460.00, prevClose: 460.20 },
    { symbol: "SBIN", name: "State Bank of India", exchange: "NSE", price: 845.20, change: 9.30, net: "+1.11%", isUp: true, high: 852.00, low: 836.00, open: 838.00, prevClose: 835.90 }
  ]);
  const [holdings, setHoldings] = useState([
    { id: "h1", symbol: "INFY", name: "Infosys Ltd.", qty: 15, avgPrice: 1420.00, price: 1540.50, pnl: 1807.50, net: "+8.49%", dayChange: "+0.80%", isUp: true },
    { id: "h2", symbol: "RELIANCE", name: "Reliance Industries", qty: 10, avgPrice: 2750.00, price: 2945.75, pnl: 1957.50, net: "+7.12%", dayChange: "+1.17%", isUp: true }
  ]);
  const [positions, setPositions] = useState([
    { id: "p1", symbol: "HDFCBANK", name: "HDFC Bank", product: "MIS", qty: 50, avgPrice: 1615.00, price: 1610.00, pnl: -250.00, net: "-0.31%", isUp: false }
  ]);
  const [orders, setOrders] = useState([
    { id: "ORD-9821", time: "10:14:22", type: "BUY", symbol: "INFY", product: "CNC", qty: 15, price: 1420.00, status: "COMPLETE", orderType: "LIMIT" }
  ]);
  const [funds, setFunds] = useState({
    availableMargin: 174250.00,
    usedMargin: 25750.00,
    availableCash: 174250.00,
    openingBalance: 200000.00,
    payin: 0.00,
    span: 18200.00,
    delivery: 7550.00
  });

  const [selectedStock, setSelectedStock] = useState(null);
  const [orderModal, setOrderModal] = useState({ open: false, stock: null, mode: 'BUY' });
  const [toastMsg, setToastMsg] = useState('');

  // Synchronize state from Backend REST API
  useEffect(() => {
    fetchInitialData();
    const interval = setInterval(fetchLiveData, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchInitialData = async () => {
    try {
      const [profRes, stockRes, holdRes, posRes, ordRes, fundRes] = await Promise.all([
        axios.get(`${API_BASE}/user/profile`),
        axios.get(`${API_BASE}/stocks`),
        axios.get(`${API_BASE}/holdings`),
        axios.get(`${API_BASE}/positions`),
        axios.get(`${API_BASE}/orders`),
        axios.get(`${API_BASE}/funds`)
      ]);

      if (profRes.data) setProfile(profRes.data);
      if (stockRes.data) setStocks(stockRes.data);
      if (holdRes.data) setHoldings(holdRes.data);
      if (posRes.data) setPositions(posRes.data);
      if (ordRes.data) setOrders(ordRes.data);
      if (fundRes.data) setFunds(fundRes.data);
    } catch (err) {
      console.log("Backend offline or initializing; using state engine.");
    }
  };

  const fetchLiveData = async () => {
    try {
      const [stockRes, holdRes, posRes] = await Promise.all([
        axios.get(`${API_BASE}/stocks`),
        axios.get(`${API_BASE}/holdings`),
        axios.get(`${API_BASE}/positions`)
      ]);
      if (stockRes.data) setStocks(stockRes.data);
      if (holdRes.data) setHoldings(holdRes.data);
      if (posRes.data) setPositions(posRes.data);
    } catch (err) {
      // Ignore background fetch error
    }
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  // Handlers for Buy / Sell / Chart
  const handleBuyStock = (stock) => {
    setOrderModal({ open: true, stock, mode: 'BUY' });
  };

  const handleSellStock = (stock) => {
    setOrderModal({ open: true, stock, mode: 'SELL' });
  };

  const handleViewChart = (stock) => {
    setSelectedStock(stock);
    setActiveTab('chart');
  };

  const handlePlaceOrder = async (orderPayload) => {
    try {
      const res = await axios.post(`${API_BASE}/orders/place`, orderPayload);
      showToast(res.data.message || "Order placed successfully!");
      fetchInitialData();
    } catch (err) {
      // Fallback local placement
      const cost = orderPayload.qty * orderPayload.price;
      if (orderPayload.action === 'BUY' && cost > funds.availableMargin) {
        showToast("Insufficient margin!");
        return;
      }

      setFunds(prev => ({
        ...prev,
        availableMargin: orderPayload.action === 'BUY' ? prev.availableMargin - cost : prev.availableMargin + cost,
        usedMargin: orderPayload.action === 'BUY' ? prev.usedMargin + cost : prev.usedMargin
      }));

      const newOrd = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        time: new Date().toLocaleTimeString(),
        type: orderPayload.action,
        symbol: orderPayload.symbol,
        product: orderPayload.product,
        qty: orderPayload.qty,
        price: orderPayload.price,
        status: "COMPLETE",
        orderType: orderPayload.orderType
      };

      setOrders(prev => [newOrd, ...prev]);

      if (orderPayload.action === 'BUY') {
        if (orderPayload.product === 'CNC') {
          setHoldings(prev => {
            const existing = prev.find(h => h.symbol === orderPayload.symbol);
            if (existing) {
              return prev.map(h => h.symbol === orderPayload.symbol ? {
                ...h,
                qty: h.qty + orderPayload.qty
              } : h);
            }
            return [...prev, {
              id: `h-${Date.now()}`,
              symbol: orderPayload.symbol,
              name: orderPayload.symbol,
              qty: orderPayload.qty,
              avgPrice: orderPayload.price,
              price: orderPayload.price,
              pnl: 0,
              net: "0.00%",
              isUp: true
            }];
          });
        } else {
          setPositions(prev => [...prev, {
            id: `p-${Date.now()}`,
            symbol: orderPayload.symbol,
            product: 'MIS',
            qty: orderPayload.qty,
            avgPrice: orderPayload.price,
            price: orderPayload.price,
            pnl: 0,
            net: "0.00%",
            isUp: true
          }]);
        }
      }
      showToast(`${orderPayload.action} order executed for ${orderPayload.qty} shares of ${orderPayload.symbol}`);
    }
  };

  const handleCancelOrder = async (orderId) => {
    try {
      await axios.post(`${API_BASE}/orders/cancel`, { orderId });
      showToast(`Order ${orderId} cancelled`);
      fetchInitialData();
    } catch (err) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'CANCELLED' } : o));
      showToast(`Order ${orderId} cancelled`);
    }
  };

  const handleUpdateFunds = async (amount, type) => {
    try {
      const res = await axios.post(`${API_BASE}/funds/update`, { amount, type });
      setFunds(res.data.funds);
      showToast(res.data.message);
    } catch (err) {
      if (type === 'ADD') {
        setFunds(prev => ({
          ...prev,
          availableMargin: prev.availableMargin + amount,
          availableCash: prev.availableCash + amount
        }));
        showToast(`Added ₹${amount.toLocaleString('en-IN')}`);
      } else {
        setFunds(prev => ({
          ...prev,
          availableMargin: prev.availableMargin - amount,
          availableCash: prev.availableCash - amount
        }));
        showToast(`Withdrew ₹${amount.toLocaleString('en-IN')}`);
      }
    }
  };

  const handleExitPosition = (pos) => {
    handlePlaceOrder({
      symbol: pos.symbol,
      qty: pos.qty,
      price: pos.price,
      orderType: 'MARKET',
      action: 'SELL',
      product: pos.product
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#fff' }}>
      <Topbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        stocks={stocks}
        funds={funds}
      />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Watchlist
          stocks={stocks}
          onSelectStock={setSelectedStock}
          onBuyStock={handleBuyStock}
          onSellStock={handleSellStock}
          onViewChart={handleViewChart}
        />

        <main style={{ flex: 1, overflowY: 'auto', backgroundColor: '#fcfcfc' }}>
          {activeTab === 'dashboard' && (
            <DashboardHome
              profile={profile}
              funds={funds}
              holdings={holdings}
              positions={positions}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'orders' && (
            <Orders
              orders={orders}
              onCancelOrder={handleCancelOrder}
            />
          )}

          {activeTab === 'holdings' && (
            <Holdings
              holdings={holdings}
              onSellStock={handleSellStock}
              onViewChart={handleViewChart}
            />
          )}

          {activeTab === 'positions' && (
            <Positions
              positions={positions}
              onExitPosition={handleExitPosition}
              onViewChart={handleViewChart}
            />
          )}

          {activeTab === 'funds' && (
            <Funds
              funds={funds}
              onUpdateFunds={handleUpdateFunds}
            />
          )}

          {activeTab === 'chart' && (
            <StockChart
              selectedStock={selectedStock || stocks[0]}
              onBuyStock={handleBuyStock}
              onSellStock={handleSellStock}
            />
          )}
        </main>
      </div>

      {/* Order Modal */}
      {orderModal.open && (
        <OrderModal
          stock={orderModal.stock}
          mode={orderModal.mode}
          onClose={() => setOrderModal({ open: false, stock: null, mode: 'BUY' })}
          onPlaceOrder={handlePlaceOrder}
          funds={funds}
        />
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div style={styles.toast}>
          {toastMsg}
        </div>
      )}
    </div>
  );
}

const styles = {
  toast: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    backgroundColor: '#323232',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    fontSize: '13px',
    fontWeight: '500',
    zIndex: 2000,
    animation: 'fadeIn 0.3s ease'
  }
};

export default App;
