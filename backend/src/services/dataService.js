const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

let salesData = [];
let isLoaded = false;

const loadData = () => {
  return new Promise((resolve, reject) => {
    if (isLoaded) {
      console.log('⚠️ Data already loaded, skipping reload');
      return resolve(salesData);
    }

    const csvPath = path.join(__dirname, '../../data/sales_data.csv');
    let recordCount = 0;

    salesData = [];

    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        if (recordCount < 2) {
          console.log('📋 Sample record:', JSON.stringify(row, null, 2));
        }

        salesData.push({
          transactionId: row['Transaction ID'] || '',
          date: row['Date'] || '',
          customerId: row['Customer ID'] || '',
          customerName: row['Customer Name'] || row['Customer name'] || '',
          phoneNumber: row['Phone Number'] || '',
          gender: row['Gender'] || '',
          age: parseInt(row['Age'], 10) || 0,
          customerRegion: row['Customer Region'] || row['Customer region'] || '',
          customerType: row['Customer Type'] || '',
          productId: row['Product ID'] || '',
          productName: row['Product Name'] || '',
          brand: row['Brand'] || '',
          productCategory: row['Product Category'] || '',
          tags: row['Tags'] || '',
          quantity: parseInt(row['Quantity'], 10) || 0,
          pricePerUnit: parseFloat(row['Price per Unit']) || 0,
          discountPercentage: parseFloat(row['Discount Percentage']) || 0,
          totalAmount: parseFloat(row['Total Amount']) || 0,
          finalAmount: parseFloat(row['Final Amount']) || 0,
          paymentMethod: row['Payment Method'] || '',
          orderStatus: row['Order Status'] || '',
          deliveryType: row['Delivery Type'] || '',
          storeId: row['Store ID'] || '',
          storeLocation: row['Store Location'] || '',
          salespersonId: row['Salesperson ID'] || '',
          employeeName: row['Employee Name'] || row['Employee name'] || ''
        });

        recordCount++;
      })
      .on('end', () => {
        isLoaded = true;
        console.log(`✅ Loaded ${salesData.length} records`);
        console.log('📋 First parsed record:', JSON.stringify(salesData[0], null, 2));
        resolve(salesData);
      })
      .on('error', (err) => {
        reject(err);
      });
  });
};

const getData = () => {
  return salesData;
};

module.exports = { loadData, getData };
