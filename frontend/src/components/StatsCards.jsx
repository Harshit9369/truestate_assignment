import React from 'react';

export const StatsCards = ({ statistics }) => {
  if (!statistics) {
    return (
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-content">
            <div className="stat-label-row">
              <span className="stat-label">Total unsold</span>
              <div className="stat-avatar bg-green">U</div>
              <svg className="stat-info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
                <path d="M8 7V11M8 5V5.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-value">10</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-content">
            <div className="stat-label-row">
              <span className="stat-label">Total Amount</span>
              <svg className="stat-info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
                <path d="M8 7V11M8 5V5.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-value-row">
              <span className="stat-value">₹89,000</span>
              <span className="stat-subtext">(19 SRs)</span>
            </div>
          </div>
        </div>

        <div className="stat-card stat-card-highlighted">
          <div className="stat-card-content">
            <div className="stat-label-row">
              <span className="stat-label">Total Discount</span>
              <svg className="stat-info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
                <path d="M8 7V11M8 5V5.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-value-row">
              <span className="stat-value">₹15000</span>
              <span className="stat-subtext">(45 SRs)</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-card-content">
          <div className="stat-label-row">
            <span className="stat-label">Total unsold</span>
            <div className="stat-avatar bg-green">U</div>
            <svg className="stat-info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
              <path d="M8 7V11M8 5V5.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="stat-value">{statistics.totalItems}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-card-content">
          <div className="stat-label-row">
            <span className="stat-label">Total Amount</span>
            <svg className="stat-info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
              <path d="M8 7V11M8 5V5.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="stat-value-row">
            <span className="stat-value">₹{statistics.totalAmount?.toLocaleString('en-IN')}</span>
            <span className="stat-subtext">({statistics.totalRecords} SRs)</span>
          </div>
        </div>
      </div>

      <div className="stat-card stat-card-highlighted">
        <div className="stat-card-content">
          <div className="stat-label-row">
            <span className="stat-label">Total Discount</span>
            <svg className="stat-info-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
              <path d="M8 7V11M8 5V5.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="stat-value-row">
            <span className="stat-value">₹{statistics.totalDiscount?.toLocaleString('en-IN')}</span>
            <span className="stat-subtext">({statistics.totalRecords} SRs)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
