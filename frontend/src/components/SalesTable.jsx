import React from 'react';

export const SalesTable = ({ data, loading }) => {
  if (loading) return <div style={styles.loader}>Loading...</div>;

  if (!data || data.length === 0) return <div style={styles.noData}>No results found</div>;

  return (
    <div style={styles.tableContainer}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date</th>
            <th>Customer Name</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Amount</th>
            <th>Payment</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>{row.transactionId}</td>
              <td>{row.date}</td>
              <td>{row.customerName}</td>
              <td>{row.phoneNumber}</td>
              <td>{row.customerRegion}</td>
              <td>{row.productCategory}</td>
              <td>{row.quantity}</td>
              <td>₹{row.totalAmount.toLocaleString()}</td>
              <td>{row.paymentMethod}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tableContainer: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '13px' },
  noData: { padding: '40px', textAlign: 'center', color: '#999' },
  loader: { padding: '40px', textAlign: 'center', color: '#666' }
};
