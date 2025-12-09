const express = require('express');
const router = express.Router();

const {
  getData,
  getFilterOptions,
  calculateStatistics
} = require('../services/dataService');

// =======================
// ✅ SALES DATA ROUTE (MAIN TABLE + DASHBOARD)
// URL USED BY FRONTEND:
// GET /api/sales?page=1&search=&filters={}
// =======================
router.get('/sales', async (req, res) => {
  try {
    const {
      search,
      filters,
      sortBy,
      sortOrder,
      page = 1
    } = req.query;

    let parsedFilters = null;

    if (filters) {
      try {
        parsedFilters = JSON.parse(filters);
      } catch (err) {
        return res.status(400).json({ error: 'Invalid filters JSON' });
      }
    }

    const result = await getData({
      search,
      filters: parsedFilters,
      sortBy,                   
      sortOrder,               
      page: Number(page),
      pageSize: 10
    });

    const statistics = await calculateStatistics(parsedFilters);

    res.json({
      ...result,
      statistics
    });
  } catch (error) {
    console.error('❌ Sales API Error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// =======================
// ✅ FILTER OPTIONS ROUTE (DROPDOWNS)
// URL USED BY FRONTEND:
// GET /api/filter-options
// =======================
router.get('/filter-options', async (req, res) => {
  try {
    const options = await getFilterOptions();
    res.json(options);
  } catch (error) {
    console.error('❌ Filter Options Error:', error);
    res.status(500).json({
      error: 'Failed to load filter options',
      message: error.message
    });
  }
});

// =======================
// ✅ STATISTICS ROUTE (OPTIONAL - REALTIME STATS)
// URL USED BY FRONTEND:
// POST /api/statistics
// =======================
router.post('/statistics', async (req, res) => {
  try {
    const { filters } = req.body;
    const statistics = await calculateStatistics(filters);
    res.json(statistics);
  } catch (error) {
    console.error('❌ Statistics Error:', error);
    res.status(500).json({
      error: 'Failed to calculate statistics',
      message: error.message
    });
  }
});

module.exports = router;
