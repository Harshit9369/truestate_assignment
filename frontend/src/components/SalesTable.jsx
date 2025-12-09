import React, { useState } from 'react';

export const SalesTable = ({ data, loading }) => {
  const [copiedId, setCopiedId] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const formatPhone = (phone) => {
    if (!phone) return '';
    const phoneStr = phone.toString();
    return phoneStr.startsWith('+91') ? phoneStr : `+91 ${phoneStr}`;
  };

  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-container">
          <p>Loading data...</p>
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

                {/* ✅ PHONE WITH FIGMA-STYLE COPY ICON */}
                <td className="phone-cell">
                  {formatPhone(row.phoneNumber)}

                  <button
                    className="copy-btn figma-copy"
                    onClick={() =>
                      copyToClipboard(
                        formatPhone(row.phoneNumber),
                        `phone-${idx}`
                      )
                    }
                    title="Copy phone number"
                  >
                    {copiedId === `phone-${idx}` ? (
                      // ✅ SUCCESS CHECK ICON (GREEN)
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      // ✅ FIGMA OUTLINED CLIPBOARD ICON
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                  </button>
                </td>

                <td>{row.gender}</td>
                <td>{row.age}</td>
                <td>{row.customerRegion}</td>

                <td className="bold-cell">{row.productCategory}</td>

                <td className="quantity-cell">{row.quantity}</td>

                <td className="amount-cell">
                  ₹{row.totalAmount?.toLocaleString('en-IN')}
                </td>

                <td>{row.customerRegion}</td>

                <td className="bold-cell">{row.productId}</td>

                <td className="bold-cell">{row.employeeName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
