import React, { useState } from 'react';
import { PlusCircle, MinusCircle, Wallet, Shield } from 'lucide-react';

export default function Funds({ funds, onUpdateFunds }) {
  const [modalType, setModalType] = useState(null); // 'ADD' | 'WITHDRAW' | null
  const [amountInput, setAmountInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const amt = parseFloat(amountInput);

    if (isNaN(amt) || amt <= 0) {
      setErrorMsg('Please enter a valid positive amount');
      return;
    }

    if (modalType === 'WITHDRAW' && amt > funds.availableMargin) {
      setErrorMsg('Withdrawal amount exceeds available margin');
      return;
    }

    onUpdateFunds(amt, modalType);
    setModalType(null);
    setAmountInput('');
  };

  return (
    <div style={{ padding: '30px', maxWidth: '950px' }}>
      {/* Action Banner */}
      <div style={styles.topBanner}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#222' }}>Funds Overview</h2>
          <span style={{ fontSize: '12px', color: '#666' }}>Instant pay-in via UPI/Netbanking and instant withdrawal.</span>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={styles.addBtn} onClick={() => setModalType('ADD')}>
            <PlusCircle size={15} /> Add funds
          </button>
          <button style={styles.withdrawBtn} onClick={() => setModalType('WITHDRAW')}>
            <MinusCircle size={15} /> Withdraw
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div style={styles.grid2Col}>
        {/* Equity Margin */}
        <div style={styles.card}>
          <div style={styles.cardTitleRow}>
            <Wallet size={18} color="#387ed1" />
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Equity</h3>
          </div>

          <div style={{ margin: '24px 0' }}>
            <span style={{ fontSize: '32px', fontWeight: 700, color: '#222' }}>
              ₹{funds.availableMargin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
            <p style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>Available margin</p>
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
          <div style={styles.detailRow}>
            <span>Opening balance</span>
            <span style={{ fontWeight: 600 }}>₹{funds.openingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={styles.detailRow}>
            <span>Payin</span>
            <span style={{ fontWeight: 600 }}>₹{funds.payin.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={styles.detailRow}>
            <span>SPAN Margin</span>
            <span style={{ fontWeight: 600 }}>₹{funds.span.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={styles.detailRow}>
            <span>Delivery margin</span>
            <span style={{ fontWeight: 600 }}>₹{funds.delivery.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* Commodity Margin */}
        <div style={styles.card}>
          <div style={styles.cardTitleRow}>
            <Shield size={18} color="#ff9800" />
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Commodity</h3>
          </div>

          <div style={{ margin: '24px 0' }}>
            <span style={{ fontSize: '32px', fontWeight: 700, color: '#222' }}>
              ₹0.00
            </span>
            <p style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>Available margin</p>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.detailRow}>
            <span>Used margin</span>
            <span style={{ fontWeight: 600 }}>₹0.00</span>
          </div>
          <div style={styles.detailRow}>
            <span>Available cash</span>
            <span style={{ fontWeight: 600 }}>₹0.00</span>
          </div>
        </div>
      </div>

      {/* Add / Withdraw Funds Modal */}
      {modalType && (
        <div className="modal-overlay" onClick={() => setModalType(null)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', color: '#222' }}>
              {modalType === 'ADD' ? 'Add Funds via Instant Transfer' : 'Withdraw Funds to Bank Account'}
            </h3>

            {errorMsg && (
              <div style={styles.errorBanner}>{errorMsg}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '6px' }}>
                  Amount (₹)
                </label>
                <input
                  type="number"
                  placeholder="Enter amount eg: 10000"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  style={styles.modalInput}
                  autoFocus
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  style={styles.cancelModalBtn}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  style={modalType === 'ADD' ? styles.addSubmitBtn : styles.withdrawSubmitBtn}
                >
                  {modalType === 'ADD' ? 'Deposit Instant' : 'Confirm Withdrawal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  topBanner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    padding: '20px 24px',
    marginBottom: '24px'
  },
  addBtn: {
    backgroundColor: '#26a69a',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '10px 20px',
    fontSize: '13px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer'
  },
  withdrawBtn: {
    backgroundColor: '#387ed1',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '10px 20px',
    fontSize: '13px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer'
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
  cardTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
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
    marginBottom: '10px'
  },
  modalCard: {
    backgroundColor: '#fff',
    padding: '24px',
    borderRadius: '8px',
    width: '400px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
  },
  modalInput: {
    width: '100%',
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none'
  },
  errorBanner: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '8px 12px',
    borderRadius: '4px',
    fontSize: '12px',
    marginBottom: '12px'
  },
  cancelModalBtn: {
    padding: '8px 16px',
    border: '1px solid #ccc',
    backgroundColor: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  },
  addSubmitBtn: {
    padding: '8px 20px',
    border: 'none',
    backgroundColor: '#26a69a',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600'
  },
  withdrawSubmitBtn: {
    padding: '8px 20px',
    border: 'none',
    backgroundColor: '#387ed1',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '600'
  }
};
