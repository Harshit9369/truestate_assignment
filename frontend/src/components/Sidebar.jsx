import React, { useState } from 'react';

export const Sidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    services: false,
    invoices: false
  });
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <aside className="sidebar-container">
      {/* User Profile Section */}
      <div className="sidebar-profile">
        <div className="profile-header">
          <div className="profile-left">
            <div className="vault-logo">V</div>
            <div className="profile-info">
              <h3>Vault</h3>
              <p>Anurag Yadav</p>
            </div>
          </div>
          <button 
            className="profile-menu-trigger"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Dropdown Menu */}
        {showProfileMenu && (
          <div className="profile-dropdown">
            <button className="dropdown-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M3 14C3 11.2 5.2 9 8 9C10.8 9 13 11.2 13 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Profile Settings
            </button>
            <button className="dropdown-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 5V8L10.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Activity Log
            </button>
            <div className="dropdown-divider" />
            <button className="dropdown-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 14H3C2.4 14 2 13.6 2 13V3C2 2.4 2.4 2 3 2H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M11 11L14 8L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        <ul className="nav-list">
          <li className="nav-item">
            <a href="#" className="nav-link">
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="11" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="3" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="11" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span>Dashboard</span>
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link">
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span>Nexus</span>
            </a>
          </li>

          <li className="nav-item">
            <a href="#" className="nav-link">
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 6V10L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>Intake</span>
            </a>
          </li>

          {/* Services Section with Submenu */}
          <li className="nav-item">
            <button 
              className="nav-link nav-expandable"
              onClick={() => toggleSection('services')}
            >
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M3 8H17" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span>Services</span>
              <svg 
                className={`nav-chevron ${expandedSections.services ? 'expanded' : ''}`}
                width="16" height="16" viewBox="0 0 16 16" fill="none"
              >
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {expandedSections.services && (
              <ul className="nav-submenu">
                <li className="nav-subitem">
                  <a href="#" className="nav-sublink">
                    <svg className="nav-subicon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <span>Pre-active</span>
                  </a>
                </li>
                <li className="nav-subitem">
                  <a href="#" className="nav-sublink">
                    <svg className="nav-subicon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="3" y="3" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <span>Active</span>
                  </a>
                </li>
                <li className="nav-subitem">
                  <a href="#" className="nav-sublink">
                    <svg className="nav-subicon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <span>Blocked</span>
                  </a>
                </li>
                <li className="nav-subitem">
                  <a href="#" className="nav-sublink">
                    <svg className="nav-subicon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <span>Closed</span>
                  </a>
                </li>
              </ul>
            )}
          </li>

          {/* Invoices Section with Submenu */}
          <li className="nav-item">
            <button 
              className="nav-link nav-expandable"
              onClick={() => toggleSection('invoices')}
            >
              <svg className="nav-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 3H15C16.1046 3 17 3.89543 17 5V17L10 14L3 17V5C3 3.89543 3.89543 3 5 3Z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <span>Invoices</span>
              <svg 
                className={`nav-chevron ${expandedSections.invoices ? 'expanded' : ''}`}
                width="16" height="16" viewBox="0 0 16 16" fill="none"
              >
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {expandedSections.invoices && (
              <ul className="nav-submenu">
                <li className="nav-subitem">
                  <a href="#" className="nav-sublink">
                    <svg className="nav-subicon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 2H12L14 4V14H2V4L4 2Z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <span className="submenu-bold">Proforma Invoices</span>
                  </a>
                </li>
                <li className="nav-subitem">
                  <a href="#" className="nav-sublink">
                    <svg className="nav-subicon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 2H12L14 4V14H2V4L4 2Z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                    <span>Final Invoices</span>
                  </a>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </nav>

      {/* Bottom Avatar Button */}
      <div className="sidebar-footer">
        <button className="footer-avatar-btn">S</button>
      </div>
    </aside>
  );
};
