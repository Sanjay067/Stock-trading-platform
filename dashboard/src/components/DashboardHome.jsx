import React from 'react';
import { Wallet, PieChart, Activity } from 'lucide-react';

export default function DashboardHome({ profile, funds, holdings, positions, setActiveTab }) {
  // Calculate portfolio totals
  const totalInvestment = holdings.reduce((sum, h) => sum + (h.avgPrice * h.qty), 0);
  const currentValue = holdings.reduce((sum, h) => sum + (h.price * h.qty), 0);
  const totalPnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? ((totalPnl / totalInvestment) * 100).toFixed(2) : 0;

  return (
    <div style={{ padding: '30px', maxWidth: '1000px' }}>
      {/* Greeting Banner */}
      <div style={styles.greetingHeader}>
        <h2 style={{ fontSize: '22px', fontWeight: 600, color: '#222' }}>
          Hi, {profile.name || 'Sanjay Gowda'}
        </h2>
        <span style={{ fontSize: '13px', color: '#666' }}>
          Welcome back to Kite. Here is your portfolio snapshot.
        </span>
      </div>

      <div style={styles.grid2Col}>
        {/* Equity Margin Summary */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Wallet size={18} color="#387ed1" />
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Equity Margin</h3>
            </div>
            <button style={styles.linkBtn} onClick={() => setActiveTab('funds')}>View Funds</button>
          </div>

          <div style={{ margin: '20px 0' }}>
            <span style={{ fontSize: '32px', fontWeight: 700, color: '#222' }}>
              ₹{funds.availableMargin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
            <p style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>Margin available</p>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.detailRow}>
            <span>Used margin</span>
            <span style={{ fontWeight: 600 }}>₹{funds.usedMargin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={styles.detailRow}>
            <span>Available cash</span>
            <span style={{ fontWeight: 600 }}>₹{funds.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* Portfolio Summary Card */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PieChart size={18} color="#387ed1" />
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Holdings ({holdings.length})</h3>
            </div>
            <button style={styles.linkBtn} onClick={() => setActiveTab('holdings')}>View Holdings</button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0' }}>
            <div>
              <span style={{ fontSize: '28px', fontWeight: 700, color: totalPnl >= 0 ? '#26a69a' : '#ef5350' }}>
                {totalPnl >= 0 ? `+₹${totalPnl.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : `-₹${Math.abs(totalPnl).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
              </span>
              <p style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                P&L ({pnlPercent}%)
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '18px', fontWeight: 600, color: '#222' }}>
                ₹{currentValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
              <p style={{ fontSize: '12px', color: '#666' }}>Current value</p>
            </div>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.detailRow}>
            <span>Investment value</span>
            <span style={{ fontWeight: 600 }}>₹{totalInvestment.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>

      {/* Active Positions & Orders Overview */}
      <div style={{ ...styles.card, marginTop: '24px' }}>
        <div style={styles.cardHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#387ed1" />
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Active Intraday Positions ({positions.length})</h3>
          </div>
          <button style={styles.linkBtn} onClick={() => setActiveTab('positions')}>View Positions</button>
        </div>

        <div style={{ marginTop: '16px' }}>
          {positions.length === 0 ? (
            <p style={{ fontSize: '13px', color: '#888', textAlign: 'center', padding: '20px' }}>No active intraday positions.</p>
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
                </tr>
              </thead>
              <tbody>
                {positions.map(p => (
                  <tr key={p.id}>
                    <td><span className="tag-badge tag-buy">{p.product}</span></td>
                    <td style={{ fontWeight: 600 }}>{p.symbol}</td>
                    <td>{p.qty}</td>
                    <td>₹{p.avgPrice.toFixed(2)}</td>
                    <td>₹{p.price.toFixed(2)}</td>
                    <td style={{ fontWeight: 600, color: p.pnl >= 0 ? '#26a69a' : '#ef5350' }}>
                      {p.pnl >= 0 ? `+₹${p.pnl.toFixed(2)}` : `-₹${Math.abs(p.pnl).toFixed(2)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  greetingHeader: {
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid #eee'
  },
  grid2Col: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px'
  },
  card: {
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    padding: '24px'
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: '#387ed1',
    fontWeight: '600',
    fontSize: '12px',
    cursor: 'pointer'
  },
  divider: {
    height: '1px',
    backgroundColor: '#eee',
    margin: '16px 0'
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#555',
    marginBottom: '8px'
  }
};
