import React from 'react';

export const TopBarFilters = ({ filters, filterOptions, onFilterChange }) => {
  const handleFilterChange = (filterKey, value) => {
    const currentValues = filters[filterKey] || [];
    const updated = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    onFilterChange({ ...filters, [filterKey]: updated });
  };

  // User avatars for visual design
  const userAvatars = [
    { letter: 'S', color: 'yellow-green' },
    { letter: 'R', color: 'blue' },
    { letter: 'S', color: 'green' },
    { letter: 'A', color: 'pink' },
    { letter: 'n', color: 'dark-blue' },
    { letter: 'D', color: 'red' },
    { letter: 'R', color: 'blue' },
    { letter: 'R', color: 'blue' },
    { letter: 'U', color: 'green' },
    { letter: '2', color: 'count' },
    { letter: 'S', color: 'yellow' },
    { letter: 'R', color: 'blue' },
  ];

  return (
    <div className="topbar-container">
      <div className="topbar-content">
        {/* Title */}
        <h1 className="topbar-title">Sales Management System</h1>

        {/* Filter Row with Avatar Decorations */}
        <div className="filter-row">
          {/* Avatar decorations */}
          <div className="filter-avatars-left">
            <span className="filter-avatar bg-yellow-green">S</span>
            <span className="filter-avatar bg-blue">R</span>
          </div>

          {/* Customer Region Filter */}
          <div className="filter-dropdown-wrapper">
            <span className="filter-avatar-inline bg-green">S</span>
            <span className="filter-avatar-inline bg-pink">A</span>
            <span className="filter-avatar-inline bg-dark-blue">n</span>
            <select className="filter-dropdown">
              <option>Customer Region</option>
              {filterOptions?.regions?.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          {/* Gender Filter */}
          <div className="filter-dropdown-wrapper">
            <select className="filter-dropdown">
              <option>Gender</option>
              {filterOptions?.genders?.map(gender => (
                <option key={gender} value={gender}>{gender}</option>
              ))}
            </select>
          </div>

          {/* Age Range Filter */}
          <div className="filter-dropdown-wrapper">
            <select className="filter-dropdown">
              <option>Age Range</option>
              <option value="18-25">18-25</option>
              <option value="26-35">26-35</option>
              <option value="36-45">36-45</option>
              <option value="46+">46+</option>
            </select>
          </div>

          {/* Product Category Filter */}
          <div className="filter-dropdown-wrapper">
            <span className="filter-avatar-inline bg-red">D</span>
            <span className="filter-avatar-inline bg-blue">R</span>
            <span className="filter-avatar-inline bg-teal-user">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
                <path d="M6 0C4.5 0 3 1 3 3C3 4.5 4.5 6 6 6C7.5 6 9 4.5 9 3C9 1 7.5 0 6 0ZM6 7C3 7 0 8.5 0 10.5V12H12V10.5C12 8.5 9 7 6 7Z"/>
              </svg>
            </span>
            <select className="filter-dropdown">
              <option>Product Category</option>
              {filterOptions?.categories?.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Tags Filter */}
          <div className="filter-dropdown-wrapper">
            <select className="filter-dropdown">
              <option>Tags</option>
              {filterOptions?.tags?.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>

          {/* Payment Method Filter */}
          <div className="filter-dropdown-wrapper">
            <span className="filter-avatar-inline bg-blue">R</span>
            <span className="filter-avatar-inline bg-green">U</span>
            <span className="filter-avatar-inline bg-count">2</span>
            <select className="filter-dropdown">
              <option>Payment Method</option>
              {filterOptions?.paymentMethods?.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div className="filter-dropdown-wrapper">
            <select className="filter-dropdown">
              <option>Date</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          {/* Sort Dropdown - Right aligned */}
          <div className="filter-dropdown-wrapper ml-auto">
            <span className="filter-avatar-inline bg-yellow">S</span>
            <span className="filter-avatar-inline bg-blue">R</span>
            <span className="filter-avatar-inline bg-teal-user">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
                <path d="M6 0C4.5 0 3 1 3 3C3 4.5 4.5 6 6 6C7.5 6 9 4.5 9 3C9 1 7.5 0 6 0ZM6 7C3 7 0 8.5 0 10.5V12H12V10.5C12 8.5 9 7 6 7Z"/>
              </svg>
            </span>
            <select className="filter-dropdown">
              <option>Sort by: Customer Name (A-Z)</option>
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="quantity-desc">Quantity (High to Low)</option>
              <option value="quantity-asc">Quantity (Low to High)</option>
              <option value="name-asc">Customer Name (A-Z)</option>
              <option value="name-desc">Customer Name (Z-A)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
