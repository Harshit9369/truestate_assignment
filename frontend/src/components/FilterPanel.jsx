import React, { useState } from 'react';

export const FilterPanel = ({ filterOptions, filters, onFilterChange }) => {
  const [openSections, setOpenSections] = useState({
    regions: true,
    genders: true,
    categories: true,
    tags: true,
    paymentMethods: true,
    ageRange: true,
    dateRange: true
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCheckboxChange = (filterKey, value) => {
    const currentValues = filters[filterKey] || [];
    const updated = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];

    onFilterChange({ ...filters, [filterKey]: updated });
  };

  const handleDateChange = (field, value) => {
    onFilterChange({
      ...filters,
      dateRange: { ...filters.dateRange, [field]: value }
    });
  };

  const handleAgeChange = (field, value) => {
    const numValue = parseInt(value) || '';
    onFilterChange({
      ...filters,
      ageRange: { ...filters.ageRange, [field]: numValue }
    });
  };

  const clearAllFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = Object.keys(filters).some(key => {
    const value = filters[key];
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'object' && value !== null) {
      return Object.values(value).some(v => v !== undefined && v !== '');
    }
    return false;
  });

  if (!filterOptions) {
    return (
      <div className="filter-panel">
        <div className="loading-container">Loading filters...</div>
      </div>
    );
  }

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>🔍 Filters</h3>
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={clearAllFilters}>
            Clear All
          </button>
        )}
      </div>

      <div className="filter-content">
        {/* Customer Region */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('regions')}
          >
            <h4>Customer Region</h4>
            <span className={`filter-group-icon ${openSections.regions ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.regions && (
            <div className="filter-group-content">
              {filterOptions.regions?.map(region => (
                <label key={region} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filters.regions?.includes(region) || false}
                    onChange={() => handleCheckboxChange('regions', region)}
                  />
                  <span>{region}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Gender */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('genders')}
          >
            <h4>Gender</h4>
            <span className={`filter-group-icon ${openSections.genders ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.genders && (
            <div className="filter-group-content">
              {filterOptions.genders?.map(gender => (
                <label key={gender} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filters.genders?.includes(gender) || false}
                    onChange={() => handleCheckboxChange('genders', gender)}
                  />
                  <span>{gender}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Product Category */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('categories')}
          >
            <h4>Product Category</h4>
            <span className={`filter-group-icon ${openSections.categories ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.categories && (
            <div className="filter-group-content">
              {filterOptions.categories?.map(category => (
                <label key={category} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filters.categories?.includes(category) || false}
                    onChange={() => handleCheckboxChange('categories', category)}
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('tags')}
          >
            <h4>Tags</h4>
            <span className={`filter-group-icon ${openSections.tags ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.tags && (
            <div className="filter-group-content">
              {filterOptions.tags?.map(tag => (
                <label key={tag} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filters.tags?.includes(tag) || false}
                    onChange={() => handleCheckboxChange('tags', tag)}
                  />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Payment Method */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('paymentMethods')}
          >
            <h4>Payment Method</h4>
            <span className={`filter-group-icon ${openSections.paymentMethods ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.paymentMethods && (
            <div className="filter-group-content">
              {filterOptions.paymentMethods?.map(method => (
                <label key={method} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filters.paymentMethods?.includes(method) || false}
                    onChange={() => handleCheckboxChange('paymentMethods', method)}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Age Range */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('ageRange')}
          >
            <h4>Age Range</h4>
            <span className={`filter-group-icon ${openSections.ageRange ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.ageRange && (
            <div className="filter-group-content">
              <div className="age-range-inputs">
                <input
                  type="number"
                  className="age-input"
                  placeholder="Min"
                  min={filterOptions.ageRange?.min}
                  max={filterOptions.ageRange?.max}
                  value={filters.ageRange?.min || ''}
                  onChange={(e) => handleAgeChange('min', e.target.value)}
                />
                <input
                  type="number"
                  className="age-input"
                  placeholder="Max"
                  min={filterOptions.ageRange?.min}
                  max={filterOptions.ageRange?.max}
                  value={filters.ageRange?.max || ''}
                  onChange={(e) => handleAgeChange('max', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {/* Date Range */}
        <div className="filter-group">
          <div 
            className="filter-group-header" 
            onClick={() => toggleSection('dateRange')}
          >
            <h4>Date Range</h4>
            <span className={`filter-group-icon ${openSections.dateRange ? 'open' : ''}`}>
              ▼
            </span>
          </div>
          {openSections.dateRange && (
            <div className="filter-group-content">
              <div className="date-range-inputs">
                <input
                  type="date"
                  className="date-input"
                  value={filters.dateRange?.startDate || ''}
                  onChange={(e) => handleDateChange('startDate', e.target.value)}
                />
                <input
                  type="date"
                  className="date-input"
                  value={filters.dateRange?.endDate || ''}
                  onChange={(e) => handleDateChange('endDate', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
