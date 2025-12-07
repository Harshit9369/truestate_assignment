const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

let salesData = [];
let isLoaded = false;

const loadData = () => {
  return new Promise((resolve, reject) => {

    // ✅ HARD GUARD: PREVENT RELOADING + PREVENT RECURSION
    if (isLoaded) {
      console.log('⚠️ Data already loaded, skipping reload');
      return resolve(salesData);
    }

    const csvPath = path.join(__dirname, '../../data/sales_data.csv');
    let recordCount = 0;

    // ✅ RESET ARRAY BEFORE FIRST LOAD
    salesData = [];

    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        if (recordCount < 2) {
          console.log('📋 Sample record:', JSON.stringify(row, null, 2));
        }

        salesData.push({
          transactionId: row['Transaction ID'],
          date: row['Date'],
          customerId: row['Customer ID'],
          customerName: row['Customer Name'] || row['Customer name'] || '',
          phoneNumber: row['Phone Number'] || '',
          gender: row['Gender'] || '',
          age: parseInt(row['Age'], 10) || 0,
          customerRegion: row['Customer Region'] || row['Customer region'] || '',
          productId: row['Product ID'] || '',
          productCategory: row['Product Category'] || '',
          tags: row['Tags'] || '',
          quantity: parseInt(row['Quantity'], 10) || 0,
          paymentMethod: row['Payment Method'] || '',
          totalAmount: parseFloat(row['Total Amount']) || 0,
          employeeName: row['Employee Name'] || row['Employee name'] || ''
        });

        recordCount++;
      })
      .on('end', () => {
        isLoaded = true; // ✅ CRITICAL: STOP FUTURE RELOADS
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
