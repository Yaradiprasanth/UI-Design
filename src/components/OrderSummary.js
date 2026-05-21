import React, { useState } from 'react';
import '../styles/OrderSummary.css';

const OrderSummary = () => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('ANNUAL$50');

  const subtotal = 14998.00;
  const taxRate = 0.18; // 18% GST
  const tax = subtotal * taxRate;
  const totalDue = subtotal + tax;

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      setAppliedCoupon(couponCode);
      setCouponCode('');
      console.log('Coupon applied:', couponCode);
    }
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
          <div className="wallet-header">
            <svg className="wallet-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h10M7 19h10M5 3h14c1.105 0 2 .895 2 2v14c0 1.105-.895 2-2 2H5c-1.105 0-2-.895-2-2V5c0-1.105.895-2 2-2z" />
            </svg>
            <span className="wallet-title">Wallet Balance</span>
          </div>
          <div className="wallet-avatar">T</div>
        </div>

        <div className="coupon-section">
          <div className="apply-coupon-label">Apply Coupon</div>
          <button className="btn-apply-coupon">♦ Apply Coupon</button>
          <input
            type="text"
            className="coupon-input"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
          />
        </div>

        {appliedCoupon && (
          <div className="applied-coupon">
            <div className="coupon-info">
              <span className="coupon-code">{appliedCoupon}</span>
              <span className="coupon-desc">0% off on all annual plan</span>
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
