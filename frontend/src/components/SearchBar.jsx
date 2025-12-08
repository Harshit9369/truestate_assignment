import React from 'react';

export const SearchBar = ({ search, onSearch }) => {
  return (
    <div className="search-input-wrapper">
      <svg 
        className="search-icon" 
        width="18" 
        height="18" 
        viewBox="0 0 18 18" 
        fill="none"
      >
        <circle 
          cx="8" 
          cy="8" 
          r="6.5" 
          stroke="currentColor" 
          strokeWidth="1.5"
        />
        <path 
          d="M13 13L16 16" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round"
        />
      </svg>
      <input
        type="text"
        className="search-input"
        placeholder="Name, Phone no."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};
