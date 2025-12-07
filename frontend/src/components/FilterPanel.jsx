import React from 'react';

export const FilterPanel = ({ filterOptions, filters, onFilterChange }) => {
  const handleSelectChange = (filterKey, value) => {
    const currentValues = filters[filterKey] || [];
    const updated = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];

    onFilterChange({ ...filters, [filterKey]: updated });
  };

  if (!filterOptions) return <div>Loading filters...</div>;

  return (
    <div style={styles.filterPanel}>
      <h3>Filters</h3>

      <div style={styles.filterGroup}>
        <label><strong>Region</strong></label>
        {filterOptions.regions?.map(region => (
          <label key={region} style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={filters.regions?.includes(region) || false}
              onChange={() => handleSelectChange('regions', region)}
            />
            {region}
          </label>
        ))}
      </div>

      <div style={styles.filterGroup}>
        <label><strong>Gender</strong></label>
        {filterOptions.genders?.map(gender => (
          <label key={gender} style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={filters.genders?.includes(gender) || false}
              onChange={() => handleSelectChange('genders', gender)}
            />
            {gender}
          </label>
        ))}
      </div>

      <div style={styles.filterGroup}>
        <label><strong>Product Category</strong></label>
        {filterOptions.categories?.map(category => (
          <label key={category} style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={filters.categories?.includes(category) || false}
              onChange={() => handleSelectChange('categories', category)}
            />
            {category}
          </label>
        ))}
      </div>

      <div style={styles.filterGroup}>
        <label><strong>Payment Method</strong></label>
        {filterOptions.paymentMethods?.map(method => (
          <label key={method} style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={filters.paymentMethods?.includes(method) || false}
              onChange={() => handleSelectChange('paymentMethods', method)}
            />
            {method}
          </label>
        ))}
      </div>

      <div style={styles.filterGroup}>
        <label><strong>Age Range</strong></label>
        <input
          type="number"
          placeholder="Min Age"
          min={filterOptions.ageRange?.min}
          max={filterOptions.ageRange?.max}
          onChange={(e) => onFilterChange({
            ...filters,
            ageRange: { ...filters.ageRange, min: parseInt(e.target.value) }
          })}
          style={styles.numberInput}
        />
        <input
          type="number"
          placeholder="Max Age"
          min={filterOptions.ageRange?.min}
          max={filterOptions.ageRange?.max}
          onChange={(e) => onFilterChange({
            ...filters,
            ageRange: { ...filters.ageRange, max: parseInt(e.target.value) }
          })}
          style={styles.numberInput}
        />
      </div>
    </div>
  );
};

const styles = {
  filterPanel: {
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    marginBottom: '20px',
    maxHeight: '500px',
    overflowY: 'auto'
  },
  filterGroup: { marginBottom: '15px' },
  checkboxLabel: { display: 'block', marginBottom: '8px', cursor: 'pointer' },
  numberInput: { width: '100%', padding: '8px', marginBottom: '8px', borderRadius: '4px', border: '1px solid #ddd' }
};
