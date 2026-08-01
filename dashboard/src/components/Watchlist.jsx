import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';

export default function Watchlist({ stocks, onSelectStock, onBuyStock, onSellStock, onViewChart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWatchlist, setActiveWatchlist] = useState(1);
  const [hoveredSymbol, setHoveredSymbol] = useState(null);

  const filteredStocks = stocks.filter(s =>
    s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside style={styles.sidebar}>
      {/* Search Input */}
      <div style={styles.searchBox}>
        <Search size={16} color="#888" />
        <input
          type="text"
          placeholder="Search eg: infy, bse, nifty fut..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
        <span style={styles.countBadge}>{filteredStocks.length} / {stocks.length}</span>
      </div>

      {/* Watchlist Tabs */}
      <div style={styles.watchlistTabs}>
        {[1, 2, 3, 4, 5].map(num => (
          <button
            key={num}
            onClick={() => setActiveWatchlist(num)}
            style={activeWatchlist === num ? styles.activeTab : styles.tab}
          >
            Watchlist {num}
          </button>
        ))}
      </div>

      {/* Stock Items List */}
      <div style={styles.stockList}>
        {filteredStocks.map((stock) => {
          const isHovered = hoveredSymbol === stock.symbol;

          return (
            <div
              key={stock.symbol}
              style={{
                ...styles.stockRow,
                backgroundColor: isHovered ? '#f9f9f9' : 'transparent'
              }}
              onMouseEnter={() => setHoveredSymbol(stock.symbol)}
              onMouseLeave={() => setHoveredSymbol(null)}
              onClick={() => onSelectStock(stock)}
            >
              <div style={styles.symbolCol}>
                <span style={{ fontWeight: 600, fontSize: '13px', color: '#222' }}>
                  {stock.symbol}
                </span>
                <span style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase' }}>
                  {stock.exchange}
                </span>
              </div>

              {/* Hover Buttons vs Live Price */}
              {isHovered ? (
                <div style={styles.actionButtons} onClick={(e) => e.stopPropagation()}>
                  <button
                    style={styles.buyBtn}
                    onClick={() => onBuyStock(stock)}
                    title="Buy (B)"
                  >
                    B
                  </button>
                  <button
                    style={styles.sellBtn}
                    onClick={() => onSellStock(stock)}
                    title="Sell (S)"
                  >
                    S
                  </button>
                  <button
                    style={styles.iconBtn}
                    onClick={() => onViewChart(stock)}
                    title="Chart"
                  >
                    <BarChart2 size={13} color="#555" />
                  </button>
                </div>
              ) : (
                <div style={styles.priceCol}>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: stock.isUp ? '#26a69a' : '#ef5350'
                  }}>
                    {stock.price.toFixed(2)}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '2px',
                    color: stock.isUp ? '#26a69a' : '#ef5350'
                  }}>
                    {stock.isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {stock.change > 0 ? `+${stock.change.toFixed(2)}` : stock.change.toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: '360px',
    minWidth: '360px',
    borderRight: '1px solid #e0e0e0',
    height: 'calc(100vh - 56px)',
    backgroundColor: '#ffffff',
    display: 'flex',
    flexDirection: 'column'
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 14px',
    borderBottom: '1px solid #eee',
    gap: '8px'
  },
  searchInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: '12px',
    color: '#333'
  },
  countBadge: {
    fontSize: '10px',
    color: '#999',
    backgroundColor: '#f5f5f5',
    padding: '2px 6px',
    borderRadius: '3px'
  },
  watchlistTabs: {
    display: 'flex',
    borderBottom: '1px solid #eee',
    backgroundColor: '#fafafa'
  },
  tab: {
    flex: 1,
    padding: '8px 4px',
    border: 'none',
    background: 'none',
    fontSize: '11px',
    color: '#666',
    cursor: 'pointer',
    textAlign: 'center'
  },
  activeTab: {
    flex: 1,
    padding: '8px 4px',
    border: 'none',
    background: '#fff',
    fontSize: '11px',
    fontWeight: '600',
    color: '#387ed1',
    borderBottom: '2px solid #387ed1',
    cursor: 'pointer',
    textAlign: 'center'
  },
  stockList: {
    flex: 1,
    overflowY: 'auto'
  },
  stockRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 14px',
    borderBottom: '1px solid #f0f0f0',
    cursor: 'pointer',
    height: '50px'
  },
  symbolCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  priceCol: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'right'
  },
  actionButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  buyBtn: {
    backgroundColor: '#387ed1',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 10px',
    fontWeight: '700',
    fontSize: '11px',
    cursor: 'pointer'
  },
  sellBtn: {
    backgroundColor: '#ff9800',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 10px',
    fontWeight: '700',
    fontSize: '11px',
    cursor: 'pointer'
  },
  iconBtn: {
    backgroundColor: '#eee',
    border: 'none',
    borderRadius: '3px',
    padding: '4px 6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  }
};
