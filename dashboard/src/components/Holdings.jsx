import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function Holdings({ holdings, onSellStock, onViewChart }) {
  const totalInvestment = holdings.reduce((sum, h) => sum + (h.avgPrice * h.qty), 0);
  const currentValue = holdings.reduce((sum, h) => sum + (h.price * h.qty), 0);
  const totalPnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? ((totalPnl / totalInvestment) * 100).toFixed(2) : 0;

  return (
    <div style={{ padding: '30px', maxWidth: '1050px' }}>
      {/* Header Summary Statistics */}
      <div style={styles.summaryBar}>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total Investment</span>
          <span style={styles.summaryVal}>₹{totalInvestment.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div style={styles.summaryDivider}></div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Current Value</span>
          <span style={styles.summaryVal}>₹{currentValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div style={styles.summaryDivider}></div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total P&L</span>
          <span style={{ ...styles.summaryVal, color: totalPnl >= 0 ? '#26a69a' : '#ef5350' }}>
            {totalPnl >= 0 ? `+₹${totalPnl.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : `-₹${Math.abs(totalPnl).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
            <span style={{ fontSize: '11px', marginLeft: '6px' }}>({pnlPercent}%)</span>
          </span>
        </div>
      </div>

      {/* Holdings Table */}
      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Holdings ({holdings.length})</h3>
        </div>

        {holdings.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
            No holdings found in your portfolio.
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg Cost</th>
                <th>LTP</th>
                <th>Cur. Val</th>
                <th>P&L</th>
                <th>Net Chg</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map(h => {
                const curVal = h.price * h.qty;
                const pnl = curVal - (h.avgPrice * h.qty);

                return (
                  <tr key={h.id}>
                    <td>
                      <div>
                        <span style={{ fontWeight: 600 }}>{h.symbol}</span>
                        <div style={{ fontSize: '10px', color: '#888' }}>{h.name}</div>
                      </div>
                    </td>
                    <td>{h.qty}</td>
                    <td>₹{h.avgPrice.toFixed(2)}</td>
                    <td style={{ fontWeight: 600 }}>₹{h.price.toFixed(2)}</td>
                    <td>₹{curVal.toFixed(2)}</td>
                    <td style={{ fontWeight: 600, color: pnl >= 0 ? '#26a69a' : '#ef5350' }}>
                      {pnl >= 0 ? `+₹${pnl.toFixed(2)}` : `-₹${Math.abs(pnl).toFixed(2)}`}
                    </td>
                    <td style={{ color: h.isUp ? '#26a69a' : '#ef5350', fontWeight: 600 }}>
                      {h.net}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          style={styles.actionSellBtn}
                          onClick={() => onSellStock(h)}
                        >
                          Exit / Sell
                        </button>
                        <button
                          style={styles.actionChartBtn}
                          onClick={() => onViewChart(h)}
                        >
                          <BarChart2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  summaryBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    padding: '20px',
    marginBottom: '24px'
  },
  summaryItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  summaryLabel: {
    fontSize: '11px',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '4px'
  },
  summaryVal: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#222'
  },
  summaryDivider: {
    height: '30px',
    width: '1px',
    backgroundColor: '#eee'
  },
  tableCard: {
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  tableHeader: {
    padding: '16px 20px',
    borderBottom: '1px solid #eee'
  },
  actionSellBtn: {
    backgroundColor: '#ff9800',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 8px',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  actionChartBtn: {
    backgroundColor: '#eee',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  }
};
