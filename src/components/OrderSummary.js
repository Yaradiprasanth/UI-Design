import React, { useState } from 'react';
import '../styles/OrderSummary.css';

const OrderSummary = () => {
  const [couponInput, setCouponInput] = useState('');
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [appliedCoupon, setAppliedCoupon] = useState('WELCOME20');

  const walletBalance = 500.0;
  const subtotal = 14999.0;
  const tax = 1079.64; // as per design screenshot
  const totalDue = subtotal + tax;

  const coupons = [
    { code: 'WELCOME20', desc: '20% off on your first month' },
    { code: 'ANNUAL50', desc: '50% off on annual plans' },
  ];

  const handleApplyInputCoupon = () => {
    if (couponInput.trim()) {
      setAppliedCoupon(couponInput.trim());
      setCouponInput('');
    }
  };

  const handleApplySelectedCoupon = () => {
    setAppliedCoupon(selectedCoupon);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
  };

  return (
    <div className="order-summary-container">
      <div className="summary-section">
        <h2>Order Summary</h2>

        <div className="pricing-plan">
          <div className="price">₹4,999 <span className="period">/month</span></div>
          <div className="plan-badge">
            <span className="badge-label">SELECTED PLAN</span>
            <span className="badge-value">Startup</span>
          </div>
          <div className="plan-details">Includes 5,000 creditnotes</div>
          <button className="btn-upgrade">Upgrade to Growth Plan</button>
        </div>

        <div className="wallet-section">
          <div>
            <div className="wallet-title">Wallet Balance</div>
            <div className="wallet-amount">₹{walletBalance.toFixed(2)} available</div>
          </div>
          <button className="wallet-apply">Apply</button>
        </div>

        <div className="coupon-card">
          <div className="coupon-header">
            <div className="coupon-title">Apply Coupon</div>
            <div className="coupon-toggle">▾</div>
          </div>

          <div className="coupon-body">
            <div className="coupon-input-row">
              <input
                type="text"
                className="coupon-input"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button className="btn-apply-inline" onClick={handleApplyInputCoupon}>Apply</button>
            </div>

            <div className="coupon-options">
              {coupons.map((c) => (
                <label
                  key={c.code}
                  className={"coupon-option " + (selectedCoupon === c.code ? 'selected' : '')}
                >
                  <input
                    type="radio"
                    name="coupon"
                    value={c.code}
                    checked={selectedCoupon === c.code}
                    onChange={() => setSelectedCoupon(c.code)}
                  />
                  <div className="coupon-meta">
                    <div className="coupon-code">{c.code}</div>
                    <div className="coupon-desc">{c.desc}</div>
                  </div>
                </label>
              ))}

              <div className="coupon-actions-row">
                <button className="btn-apply-selected" onClick={handleApplySelectedCoupon}>Apply</button>
              </div>
            </div>
          </div>
        </div>

        {appliedCoupon && (
          <div className="applied-coupon">
            <div className="coupon-info">
              <span className="coupon-code">{appliedCoupon}</span>
              <span className="coupon-desc">{coupons.find(x=>x.code===appliedCoupon)?.desc || 'Applied coupon'}</span>
            </div>
            <button className="remove-coupon" onClick={handleRemoveCoupon}>×</button>
          </div>
        )}

        <div className="pricing-breakdown">
          <div className="breakdown-row">
            <span className="label">Subtotal</span>
            <span className="value">₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="breakdown-row">
            <span className="label">Tax (18% GST)</span>
            <span className="value">₹{tax.toFixed(2)}</span>
          </div>
          <div className="breakdown-row total">
            <span className="label">Total due today</span>
            <span className="value">₹{totalDue.toFixed(2)}</span>
          </div>
        </div>

        <button className="btn-proceed">Proceed to Payment</button>
      </div>
    </div>
  );
};

export default OrderSummary;
