import React from 'react';

export const SortControl = ({ sortBy, sortOrder, onSortChange }) => {
  return (
    <div className="sort-control">
      <label>Sort by:</label>
      <select 
        className="sort-select"
        value={`${sortBy}-${sortOrder}`}
        onChange={(e) => {
          const [by, order] = e.target.value.split('-');
          onSortChange(by, order);
        }}
      >
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="quantity-desc">Quantity (High to Low)</option>
        <option value="quantity-asc">Quantity (Low to High)</option>
        <option value="customerName-asc">Customer Name (A-Z)</option>
        <option value="customerName-desc">Customer Name (Z-A)</option>
      </select>
    </div>
  );
};
