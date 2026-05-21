import React, { useState } from 'react';
import './styles/App.css';
import BillingForm from './components/BillingForm';
import OrderSummary from './components/OrderSummary';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="app-container">
      <div className="search-bar-section">
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Find influencers to collaborate with"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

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
