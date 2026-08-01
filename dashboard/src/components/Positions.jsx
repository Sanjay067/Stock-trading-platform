import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function Positions({ positions, onExitPosition, onViewChart }) {
  const totalPnl = positions.reduce((sum, p) => sum + p.pnl, 0);

  return (
    <div style={{ padding: '30px', maxWidth: '1050px' }}>
      <div style={styles.summaryBar}>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total Intraday Positions</span>
          <span style={styles.summaryVal}>{positions.length}</span>
        </div>
        <div style={styles.summaryDivider}></div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Total Positions P&L</span>
          <span style={{ ...styles.summaryVal, color: totalPnl >= 0 ? '#26a69a' : '#ef5350' }}>
            {totalPnl >= 0 ? `+₹${totalPnl.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : `-₹${Math.abs(totalPnl).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
          </span>
        </div>
      </div>

      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Open Positions ({positions.length})</h3>
        </div>

        {positions.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
            No open positions currently active.
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg Price</th>
                <th>LTP</th>
                <th>P&L</th>
                <th>Chg %</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {positions.map(p => (
                <tr key={p.id}>
                  <td><span className="tag-badge tag-buy">{p.product}</span></td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{p.symbol}</span>
                  </td>
                  <td>{p.qty}</td>
                  <td>₹{p.avgPrice.toFixed(2)}</td>
                  <td style={{ fontWeight: 600 }}>₹{p.price.toFixed(2)}</td>
                  <td style={{ fontWeight: 600, color: p.pnl >= 0 ? '#26a69a' : '#ef5350' }}>
                    {p.pnl >= 0 ? `+₹${p.pnl.toFixed(2)}` : `-₹${Math.abs(p.pnl).toFixed(2)}`}
                  </td>
                  <td style={{ color: p.isUp ? '#26a69a' : '#ef5350', fontWeight: 600 }}>
                    {p.net}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        style={styles.exitBtn}
                        onClick={() => onExitPosition(p)}
                      >
                        Exit
                      </button>
                      <button
                        style={styles.chartBtn}
                        onClick={() => onViewChart(p)}
                      >
                        <BarChart2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
  exitBtn: {
    backgroundColor: '#ef5350',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  chartBtn: {
    backgroundColor: '#eee',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  }
};
