import React, { useState, useRef, useEffect } from 'react';
import { SearchBar } from './SearchBar'; // ✅ FIX 1: IMPORT ADDED

export const TopBarFilters = ({ filters, filterOptions, onFilterChange, onSortChange, search, setSearch }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = useRef({});

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openDropdown && dropdownRefs.current[openDropdown]) {
        if (!dropdownRefs.current[openDropdown].contains(event.target)) {
          setOpenDropdown(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdown]);

  // Handle multi-select toggle
  const handleFilterToggle = (filterKey, value) => {
    const currentValues = filters[filterKey] || [];
    const updated = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    onFilterChange({ ...filters, [filterKey]: updated });
  };

  // Get display label for filter button
  const getFilterLabel = (filterKey, defaultLabel) => {
    const values = filters[filterKey] || [];
    if (values.length === 0) {
      return defaultLabel;
    }
    if (values.length === 1) {
      return values[0];
    }
    return `${defaultLabel} (${values.length})`;
  };

  // Clear all filters
  const clearAllFilters = () => {
    onFilterChange({});
  };

  // Check if any filters are active
  const hasActiveFilters = Object.values(filters).some(value => {
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'object' && value !== null) {
      return Object.values(value).some(v => v !== undefined && v !== '');
    }
    return false;
  });

  // Multi-Select Dropdown Component
  const MultiSelectDropdown = ({ filterKey, options, label }) => {
    const isOpen = openDropdown === filterKey;
    const selectedValues = filters[filterKey] || [];

    return (
      <div 
        className="filter-dropdown-wrapper" 
        ref={el => dropdownRefs.current[filterKey] = el}
      >
        <button
          className={`filter-dropdown ${selectedValues.length > 0 ? 'has-selection' : ''}`}
          onClick={() => setOpenDropdown(isOpen ? null : filterKey)}
        >
          {getFilterLabel(filterKey, label)}
        </button>
        
        {isOpen && (
          <div className="dropdown-menu">
            <div className="dropdown-header">
              <span className="dropdown-title">{label}</span>
              {selectedValues.length > 0 && (
                <button
                  className="clear-selection-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFilterChange({ ...filters, [filterKey]: [] });
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            
            <div className="dropdown-options">
              {options && options.length > 0 ? (
                options.map(option => (
                  <label key={option} className="dropdown-checkbox-item">
                    <input
                      type="checkbox"
                      checked={selectedValues.includes(option)}
                      onChange={() => handleFilterToggle(filterKey, option)}
                    />
                    <span className="checkbox-label-text">{option}</span>
                    {selectedValues.includes(option) && (
                      <svg className="check-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8L6 11L13 4" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </label>
                ))
              ) : (
                <div className="no-options">No options available</div>
              )}
            </div>

            {selectedValues.length > 0 && (
              <div className="dropdown-footer">
                <span className="selection-count">{selectedValues.length} selected</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="topbar-container">
      <div className="topbar-content">
        <div className="topbar-header">
          <h1 className="topbar-title">Sales Management System</h1>
          {hasActiveFilters && (
            <button className="clear-all-filters-btn" onClick={clearAllFilters}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Clear All Filters
            </button>
          )}
          <div className="search-section">
              <SearchBar search={search} onSearch={setSearch} />
           </div>
        </div>

        <div className="filter-row">
          <MultiSelectDropdown
            filterKey="regions"
            options={filterOptions?.regions}
            label="Customer Region"
          />

          <MultiSelectDropdown
            filterKey="genders"
            options={filterOptions?.genders}
            label="Gender"
          />

          <MultiSelectDropdown
            filterKey="categories"
            options={filterOptions?.categories}
            label="Product Category"
          />

          <MultiSelectDropdown
            filterKey="tags"
            options={filterOptions?.tags}
            label="Tags"
          />

          <MultiSelectDropdown
            filterKey="paymentMethods"
            options={filterOptions?.paymentMethods}
            label="Payment Method"
          />

          <div className="filter-dropdown-wrapper ml-auto">
            <select 
              className="filter-dropdown sort-dropdown"
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split('-');
                if (onSortChange) {
                  onSortChange(sortBy, sortOrder);
                }
              }}
            >
              <option value="customerName-asc">Sort: Customer Name (A-Z)</option>
              <option value="customerName-desc">Sort: Customer Name (Z-A)</option>
              <option value="date-desc">Sort: Date (Newest First)</option>
              <option value="date-asc">Sort: Date (Oldest First)</option>
              <option value="quantity-desc">Sort: Quantity (High to Low)</option>
              <option value="quantity-asc">Sort: Quantity (Low to High)</option>
              <option value="totalAmount-desc">Sort: Amount (High to Low)</option>
              <option value="totalAmount-asc">Sort: Amount (Low to High)</option>
            </select>
          </div>
        </div>
      </div>

      <style>{`
        .topbar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .clear-all-filters-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          font-size: 14px;
          color: #dc2626;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.15s;
        }

        .clear-all-filters-btn:hover {
          background: #fee2e2;
          border-color: #fca5a5;
        }

        .filter-dropdown-wrapper {
          position: relative;
        }

        .filter-dropdown.has-selection {
          background-color: #eff6ff;
          border-color: #3b82f6;
          color: #1e40af;
          font-weight: 500;
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          min-width: 250px;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          overflow: hidden;
        }

        .dropdown-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid #e5e7eb;
          background-color: #f9fafb;
        }

        .dropdown-title {
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .clear-selection-btn {
          padding: 4px 8px;
          font-size: 12px;
          color: #dc2626;
          background: transparent;
          border: 1px solid #fecaca;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.15s;
        }

        .clear-selection-btn:hover {
          background: #fef2f2;
        }

        .dropdown-options {
          max-height: 300px;
          overflow-y: auto;
          padding: 8px 0;
        }

        .dropdown-checkbox-item {
          display: flex;
          align-items: center;
          padding: 10px 16px;
          cursor: pointer;
          transition: background-color 0.15s;
          position: relative;
        }

        .dropdown-checkbox-item:hover {
          background-color: #f9fafb;
        }

        .dropdown-checkbox-item input[type="checkbox"] {
          width: 18px;
          height: 18px;
          margin-right: 12px;
          cursor: pointer;
          accent-color: #3b82f6;
          flex-shrink: 0;
        }

        .checkbox-label-text {
          font-size: 14px;
          color: #374151;
          flex: 1;
        }

        .check-icon {
          margin-left: auto;
          flex-shrink: 0;
        }

        .no-options {
          padding: 20px;
          text-align: center;
          color: #9ca3af;
          font-size: 14px;
        }

        .dropdown-footer {
          padding: 10px 16px;
          border-top: 1px solid #e5e7eb;
          background-color: #f9fafb;
        }

        .selection-count {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
        }

        .sort-dropdown {
          min-width: 200px;
        }

        .dropdown-options::-webkit-scrollbar {
          width: 6px;
        }

        .dropdown-options::-webkit-scrollbar-track {
          background: #f9fafb;
        }

        .dropdown-options::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 3px;
        }

        .dropdown-options::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </div>
  );
};
