import React from 'react';

export const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination.totalPages) return null;

  return (
    <div style={styles.paginationContainer}>
      <button
        onClick={() => onPageChange(pagination.currentPage - 1)}
        disabled={pagination.currentPage === 1}
        style={styles.button}
      >
        Previous
      </button>

      <span style={styles.pageInfo}>
        Page {pagination.currentPage} of {pagination.totalPages}
      </span>

      <button
        onClick={() => onPageChange(pagination.currentPage + 1)}
        disabled={pagination.currentPage === pagination.totalPages}
        style={styles.button}
      >
        Next
      </button>
    </div>
  );
};

const styles = {
  paginationContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '20px' },
  button: { padding: '10px 15px', borderRadius: '6px', border: '1px solid #ddd', cursor: 'pointer', fontSize: '14px' },
  pageInfo: { fontSize: '14px', fontWeight: 'bold' }
};
