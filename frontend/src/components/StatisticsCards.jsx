import React from 'react';

export const StatisticsCards = ({ statistics }) => {
  if (!statistics) return null;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon blue">📦</div>
        <div className="stat-content">
          <h3>Total Items</h3>
          <p>{statistics.totalItems}</p>
          <span className="stat-subtext">{statistics.totalRecords} SRs</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">💰</div>
        <div className="stat-content">
          <h3>Total Amount</h3>
          <p>₹{statistics.totalAmount?.toLocaleString('en-IN')}</p>
          <span className="stat-subtext">{statistics.totalRecords} SRs</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange">🎯</div>
        <div className="stat-content">
          <h3>Total Discount</h3>
          <p>₹{statistics.totalDiscount?.toLocaleString('en-IN')}</p>
          <span className="stat-subtext">{statistics.totalRecords} SRs</span>
        </div>
      </div>
    </div>
  );
};
