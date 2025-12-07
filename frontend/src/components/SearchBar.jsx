import React from 'react';

export const SearchBar = ({ search, onSearch }) => {
  return (
    <div style={styles.searchContainer}>
      <input
        type="text"
        placeholder="Search by Customer Name or Phone Number..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        style={styles.searchInput}
      />
    </div>
  );
};

const styles = {
  searchContainer: { marginBottom: '20px' },
  searchInput: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '14px',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }
};
