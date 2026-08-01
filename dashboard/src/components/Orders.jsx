import React, { useState } from 'react';

export default function Orders({ orders, onCancelOrder }) {
  const [filter, setFilter] = useState('ALL');

  const filteredOrders = orders.filter(o => {
    if (filter === 'ALL') return true;
    return o.status === filter;
  });

  return (
    <div style={{ padding: '30px', maxWidth: '1050px' }}>
      {/* Filter Tabs */}
      <div style={styles.filterTabs}>
        {['ALL', 'COMPLETE', 'OPEN', 'CANCELLED'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={filter === status ? styles.activeFilter : styles.filterBtn}
          >
            {status} ({orders.filter(o => status === 'ALL' ? true : o.status === status).length})
          </button>
        ))}
      </div>

      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Order History</h3>
        </div>

        {filteredOrders.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
            No orders found under {filter} filter.
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Time</th>
                <th>Type</th>
                <th>Instrument</th>
                <th>Product</th>
                <th>Order Type</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(o => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 500, fontSize: '12px', color: '#666' }}>{o.id}</td>
                  <td>{o.time}</td>
                  <td>
                    <span className={`tag-badge ${o.type === 'BUY' ? 'tag-buy' : 'tag-sell'}`}>
                      {o.type}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{o.symbol}</td>
                  <td>{o.product}</td>
                  <td>{o.orderType}</td>
                  <td>{o.qty}</td>
                  <td>₹{o.price.toFixed(2)}</td>
                  <td>
                    <span className={`tag-badge ${
                      o.status === 'COMPLETE' ? 'tag-complete' : o.status === 'OPEN' ? 'tag-buy' : 'tag-cancelled'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    {o.status === 'OPEN' ? (
                      <button
                        style={styles.cancelBtn}
                        onClick={() => onCancelOrder(o.id)}
                      >
                        Cancel
                      </button>
                    ) : (
                      <span style={{ color: '#aaa', fontSize: '11px' }}>-</span>
                    )}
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
  filterTabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  filterBtn: {
    padding: '8px 16px',
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '4px',
    fontSize: '12px',
    color: '#666',
    fontWeight: '500',
    cursor: 'pointer'
  },
  activeFilter: {
    padding: '8px 16px',
    backgroundColor: '#eef5fc',
    border: '1px solid #387ed1',
    borderRadius: '4px',
    fontSize: '12px',
    color: '#387ed1',
    fontWeight: '600',
    cursor: 'pointer'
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
  cancelBtn: {
    backgroundColor: '#ef5350',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 8px',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer'
  }
};
