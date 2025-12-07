import React from 'react';

export const SortControl = ({ sortBy, sortOrder, onSortChange }) => {
  return (
    <div style={styles.sortContainer}>
      <select value={sortBy} onChange={(e) => onSortChange(e.target.value, sortOrder)} style={styles.select}>
        <option value="date">Date</option>
        <option value="quantity">Quantity</option>
        <option value="customerName">Customer Name</option>
      </select>

      <select value={sortOrder} onChange={(e) => onSortChange(sortBy, e.target.value)} style={styles.select}>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  );
};

const styles = {
  sortContainer: { display: 'flex', gap: '10px', marginBottom: '15px' },
  select: { padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' }
};
