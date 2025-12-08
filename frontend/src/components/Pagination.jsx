import React from 'react';

export const Pagination = ({ pagination, page, onPageChange }) => {
  if (!pagination.totalPages || pagination.totalPages === 0) return null;

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        Page {pagination.currentPage} of {pagination.totalPages}
        {' · '}
        {pagination.totalItems} total results
      </div>

      <div className="pagination-controls">
        <button
          className="page-btn"
          onClick={() => onPageChange(pagination.currentPage - 1)}
          disabled={pagination.currentPage === 1}
        >
          ← Previous
        </button>

        <button
          className="page-btn"
          onClick={() => onPageChange(pagination.currentPage + 1)}
          disabled={pagination.currentPage === pagination.totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
};
