import React from 'react';
import './styles/App.css';
import BillingForm from './components/BillingForm';
import OrderSummary from './components/OrderSummary';

function App() {
  return (
    <div className="app-container">
      <div className="page-header">
        <div className="header-left">
          <div className="logo">⚙</div>
          <span>Assignment</span>
        </div>
        <div className="header-right">
          <div className="user-avatars">
            <div className="avatar">👤</div>
            <div className="avatar">👤</div>
            <div className="avatar">👤</div>
            <span className="avatar-count">+3</span>
          </div>
          <span className="zoom">38%</span>
          <button className="btn-secondary">▶</button>
          <button className="btn-primary">Share</button>
        </div>
      </div>

      <div className="main-content">
        <div className="content-label">Body</div>
        <div className="checkout-container">
          <BillingForm />
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}

export default App;
