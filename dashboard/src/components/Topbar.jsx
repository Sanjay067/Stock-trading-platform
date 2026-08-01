import React from 'react';
import { User, Bell } from 'lucide-react';

export default function Topbar({ activeTab, setActiveTab, profile, stocks, funds }) {
  return (
    <header style={styles.topbar}>
      {/* Ticker bar on the left */}
      <div style={styles.tickers}>
        <div style={styles.tickerItem}>
          <span style={styles.tickerName}>NIFTY 50</span>
          <span style={styles.tickerPrice}>24,320.15</span>
          <span style={{ fontSize: '11px', color: '#26a69a', fontWeight: 600 }}>+95.40 (+0.39%)</span>
        </div>
        <div style={styles.tickerDivider}></div>
        <div style={styles.tickerItem}>
          <span style={styles.tickerName}>SENSEX</span>
          <span style={styles.tickerPrice}>79,980.40</span>
          <span style={{ fontSize: '11px', color: '#26a69a', fontWeight: 600 }}>+240.10 (+0.30%)</span>
        </div>
      </div>

      {/* Main navigation links */}
      <nav style={styles.navMenu}>
        <div style={styles.brandLogo}>
          <div style={styles.logoK}>K</div>
          <span style={styles.kiteText}>KITE</span>
        </div>

        <div style={styles.navTabs}>
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'orders', label: 'Orders' },
            { id: 'holdings', label: 'Holdings' },
            { id: 'positions', label: 'Positions' },
            { id: 'funds', label: 'Funds' },
            { id: 'chart', label: 'Analytics & Chart' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={activeTab === tab.id ? styles.activeTabBtn : styles.tabBtn}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* User profile dropdown & notification */}
        <div style={styles.userProfile}>
          <div style={styles.bellIcon}>
            <Bell size={16} color="#666" />
          </div>

          <div style={styles.profileBadge}>
            <div style={styles.avatar}>
              <User size={14} color="#387ed1" />
            </div>
            <span style={styles.userCode}>{profile.clientId || 'AB1234'}</span>
          </div>
        </div>
      </nav>
    </header>
  );
}

const styles = {
  topbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '56px',
    borderBottom: '1px solid #e0e0e0',
    backgroundColor: '#ffffff',
    padding: '0 20px',
    userSelect: 'none',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  tickers: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  tickerItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  tickerName: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#444'
  },
  tickerPrice: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#222'
  },
  tickerDivider: {
    height: '16px',
    width: '1px',
    backgroundColor: '#e0e0e0'
  },
  navMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px'
  },
  brandLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  logoK: {
    width: '24px',
    height: '24px',
    backgroundColor: '#387ed1',
    color: '#fff',
    fontWeight: '800',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px'
  },
  kiteText: {
    fontSize: '14px',
    fontWeight: '700',
    letterSpacing: '1px',
    color: '#387ed1'
  },
  navTabs: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    padding: '16px 12px',
    color: '#666',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.2s ease'
  },
  activeTabBtn: {
    background: 'none',
    border: 'none',
    padding: '16px 12px',
    color: '#387ed1',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    borderBottom: '2px solid #387ed1'
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  bellIcon: {
    cursor: 'pointer',
    padding: '6px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center'
  },
  profileBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 10px',
    borderRadius: '20px',
    backgroundColor: '#f5f5f5',
    cursor: 'pointer'
  },
  avatar: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#eef5fc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  userCode: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#333'
  }
};
