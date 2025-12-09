import React from 'react';

export const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination?.totalPages || pagination.totalPages <= 1) return null;

  const { currentPage, totalPages } = pagination;

  const getVisiblePages = () => {
    const delta = 2;
    const pages = [];

    const start = Math.max(1, currentPage - delta);
    const end = Math.min(totalPages, currentPage + delta);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="pagination-container">
      {/* ✅ PREVIOUS BUTTON */}
      <button
        className="pagination-btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← Previous
      </button>

      {/* ✅ PAGE NUMBERS (FIGMA STYLE) */}
      <div className="pagination-pages">
        {visiblePages.map((page) => (
          <button
            key={page}
            className={`pagination-page ${
              page === currentPage ? 'active' : ''
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      {/* ✅ NEXT BUTTON */}
      <button
        className="pagination-btn"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next →
      </button>
    </div>
  );
};
