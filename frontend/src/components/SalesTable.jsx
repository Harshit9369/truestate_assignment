import React, { useState } from 'react';

export const SalesTable = ({ data, loading }) => {
  const [copiedId, setCopiedId] = useState(null);
	console.log("data in sales table", data);
  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-container">
          <p> Loading data...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="table-container">
        <div className="no-data-container">
          <p>No results found</p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Try adjusting your filters or search criteria
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-wrapper">
        <table className="sales-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Phone Number</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Customer Region</th>
              <th>Product Category</th>
              <th>Quantity</th>
              <th>Total Amount</th>
              <th>Customer Region</th>
              <th>Product ID</th>
              <th>Employee Name</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={`${row.transactionId}-${idx}`}>
                <td>{row.transactionId}</td>
                <td>{row.date}</td>
                <td>{row.customerId}</td>
                <td>{row.customerName}</td>
                <td>
                  {row.phoneNumber}
                  <button
                    className="copy-btn"
                    onClick={() => copyToClipboard(row.phoneNumber, `phone-${idx}`)}
                    title="Copy phone number"
                  >
                    {copiedId === `phone-${idx}` ? '✓' : '📋'}
                  </button>
                </td>
                <td>{row.gender}</td>
                <td>{row.age}</td>
                <td>{row.customerRegion}</td>
                <td>{row.productCategory}</td>
                <td>{row.quantity}</td>
                <td>₹{row.totalAmount?.toLocaleString('en-IN')}</td>
                <td>{row.customerRegion}</td>
                <td>{row.productId}</td>
                <td>{row.employeeName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
