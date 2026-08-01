import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';

export default function OrderModal({ stock, mode, onClose, onPlaceOrder, funds }) {
  const [action, setAction] = useState(mode || 'BUY'); // 'BUY' | 'SELL'
  const [product, setProduct] = useState('CNC'); // 'MIS' (Intraday) | 'CNC' (Longterm)
  const [orderType, setOrderType] = useState('MARKET'); // 'MARKET' | 'LIMIT'
  const [qty, setQty] = useState(1);
  const [priceInput, setPriceInput] = useState(stock ? stock.price.toFixed(2) : '100.00');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (stock) {
      setPriceInput(stock.price.toFixed(2));
    }
  }, [stock]);

  if (!stock) return null;

  const currentPrice = orderType === 'MARKET' ? stock.price : (parseFloat(priceInput) || stock.price);
  const totalMarginRequired = (parseFloat(qty) || 0) * currentPrice;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const parsedQty = parseInt(qty, 10);
    if (isNaN(parsedQty) || parsedQty <= 0) {
      setErrorMsg('Please enter a valid quantity greater than 0.');
      return;
    }

    if (action === 'BUY' && totalMarginRequired > funds.availableMargin) {
      setErrorMsg(`Margin required (₹${totalMarginRequired.toLocaleString('en-IN')}) exceeds available margin (₹${funds.availableMargin.toLocaleString('en-IN')}).`);
      return;
    }

    onPlaceOrder({
      symbol: stock.symbol,
      qty: parsedQty,
      price: currentPrice,
      orderType,
      action,
      product
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <div style={{
          ...styles.header,
          backgroundColor: action === 'BUY' ? '#387ed1' : '#ff9800'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '15px', fontWeight: 700 }}>
                {action} {stock.symbol}
              </span>
              <span style={{ fontSize: '11px', opacity: 0.8 }}>x {stock.exchange}</span>
            </div>
            <span style={{ fontSize: '12px', opacity: 0.9 }}>
              LTP ₹{stock.price.toFixed(2)}
            </span>
          </div>

          {/* Buy / Sell Toggle inside modal */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={styles.modeToggle}>
              <button
                type="button"
                onClick={() => setAction('BUY')}
                style={action === 'BUY' ? styles.activeBuyTab : styles.inactiveTab}
              >
                BUY
              </button>
              <button
                type="button"
                onClick={() => setAction('SELL')}
                style={action === 'SELL' ? styles.activeSellTab : styles.inactiveTab}
              >
                SELL
              </button>
            </div>

            <X size={18} style={{ cursor: 'pointer' }} onClick={onClose} />
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '20px' }}>
          {errorMsg && (
            <div style={styles.errorBox}>
              <AlertCircle size={14} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Product Type Tabs */}
          <div style={{ marginBottom: '16px' }}>
            <label style={styles.label}>Product Type</label>
            <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
              <label style={product === 'MIS' ? styles.radioBoxActive : styles.radioBox}>
                <input
                  type="radio"
                  name="product"
                  value="MIS"
                  checked={product === 'MIS'}
                  onChange={() => setProduct('MIS')}
                  style={{ marginRight: '6px' }}
                />
                Intraday <strong>MIS</strong>
              </label>
              <label style={product === 'CNC' ? styles.radioBoxActive : styles.radioBox}>
                <input
                  type="radio"
                  name="product"
                  value="CNC"
                  checked={product === 'CNC'}
                  onChange={() => setProduct('CNC')}
                  style={{ marginRight: '6px' }}
                />
                Longterm <strong>CNC</strong>
              </label>
            </div>
          </div>

          {/* Quantity & Price Fields */}
          <div style={styles.formGrid}>
            <div>
              <label style={styles.label}>Qty</label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                style={styles.input}
              />
            </div>

            <div>
              <label style={styles.label}>Price (₹)</label>
              <input
                type="number"
                step="0.05"
                disabled={orderType === 'MARKET'}
                value={orderType === 'MARKET' ? stock.price.toFixed(2) : priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                style={{
                  ...styles.input,
                  backgroundColor: orderType === 'MARKET' ? '#f5f5f5' : '#fff'
                }}
              />
            </div>
          </div>

          {/* Order Type Radio */}
          <div style={{ margin: '16px 0' }}>
            <label style={styles.label}>Order Type</label>
            <div style={{ display: 'flex', gap: '16px', marginTop: '6px' }}>
              <label style={{ fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <input
                  type="radio"
                  name="orderType"
                  value="MARKET"
                  checked={orderType === 'MARKET'}
                  onChange={() => setOrderType('MARKET')}
                  style={{ marginRight: '4px' }}
                />
                Market
              </label>
              <label style={{ fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <input
                  type="radio"
                  name="orderType"
                  value="LIMIT"
                  checked={orderType === 'LIMIT'}
                  onChange={() => setOrderType('LIMIT')}
                  style={{ marginRight: '4px' }}
                />
                Limit
              </label>
            </div>
          </div>

          {/* Footer & Margin Required Summary */}
          <div style={styles.footerRow}>
            <div>
              <span style={{ fontSize: '11px', color: '#777' }}>Margin required</span>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#222' }}>
                ₹{totalMarginRequired.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" onClick={onClose} style={styles.cancelBtn}>
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  ...styles.submitBtn,
                  backgroundColor: action === 'BUY' ? '#387ed1' : '#ff9800'
                }}
              >
                {action} Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: '6px',
    width: '420px',
    overflow: 'hidden',
    boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
  },
  header: {
    color: '#fff',
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  modeToggle: {
    display: 'flex',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: '4px',
    padding: '2px'
  },
  activeBuyTab: {
    backgroundColor: '#fff',
    color: '#387ed1',
    fontWeight: '700',
    border: 'none',
    borderRadius: '3px',
    padding: '2px 8px',
    fontSize: '11px',
    cursor: 'pointer'
  },
  activeSellTab: {
    backgroundColor: '#fff',
    color: '#ff9800',
    fontWeight: '700',
    border: 'none',
    borderRadius: '3px',
    padding: '2px 8px',
    fontSize: '11px',
    cursor: 'pointer'
  },
  inactiveTab: {
    background: 'none',
    color: '#fff',
    border: 'none',
    padding: '2px 8px',
    fontSize: '11px',
    cursor: 'pointer'
  },
  errorBox: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '8px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '12px'
  },
  label: {
    fontSize: '11px',
    color: '#777',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  input: {
    width: '100%',
    padding: '8px 10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '13px',
    outline: 'none',
    marginTop: '4px'
  },
  radioBox: {
    flex: 1,
    border: '1px solid #ddd',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  },
  radioBoxActive: {
    flex: 1,
    border: '1px solid #387ed1',
    backgroundColor: '#eef5fc',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  },
  footerRow: {
    marginTop: '20px',
    paddingTop: '16px',
    borderTop: '1px solid #eee',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  cancelBtn: {
    padding: '8px 16px',
    border: '1px solid #ccc',
    backgroundColor: '#fff',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer'
  },
  submitBtn: {
    padding: '8px 24px',
    border: 'none',
    color: '#fff',
    fontWeight: '700',
    borderRadius: '4px',
    fontSize: '12px',
    cursor: 'pointer'
  }
};
