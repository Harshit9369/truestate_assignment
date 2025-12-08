const calculateStatistics = (data) => {
  if (!Array.isArray(data) || data.length === 0) {
    return {
      totalItems: 0,
      totalAmount: 0,
      totalDiscount: 0,
      totalRecords: 0
    };
  }

  let totalItems = 0;
  let totalAmount = 0;
  let totalDiscount = 0;

  data.forEach(item => {
    // Sum quantities
    const quantity = Number(item.quantity);
    if (Number.isFinite(quantity)) {
      totalItems += quantity;
    }

    // Sum total amounts
    const amount = Number(item.totalAmount);
    if (Number.isFinite(amount)) {
      totalAmount += amount;
    }

    // Calculate discount
    // Discount = (Price per Unit * Quantity * Discount Percentage / 100)
    const pricePerUnit = Number(item.pricePerUnit) || 0;
    const qty = Number(item.quantity) || 0;
    const discountPct = Number(item.discountPercentage) || 0;
    
    if (pricePerUnit > 0 && qty > 0 && discountPct > 0) {
      const discount = (pricePerUnit * qty * discountPct) / 100;
      totalDiscount += discount;
    }
  });

  return {
    totalItems: Math.round(totalItems),
    totalAmount: Math.round(totalAmount * 100) / 100, // Round to 2 decimals
    totalDiscount: Math.round(totalDiscount * 100) / 100,
    totalRecords: data.length
  };
};

module.exports = { calculateStatistics };
