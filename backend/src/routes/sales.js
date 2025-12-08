const express = require('express');
const router = express.Router();
const { getData } = require('../services/dataService');
const { applySearch, applyFilters, applySorting } = require('../services/filterService');
const { paginate } = require('../utils/pagination');
const { calculateStatistics } = require('../utils/statistics');

// =======================
// SALES DATA ROUTE
// =======================
router.get('/sales', (req, res) => {
  try {
    const { search, filters, sortBy, sortOrder, page } = req.query;

    let data = getData();

    // Apply search
    if (search) {
      data = applySearch(data, search);
    }

    // Apply filters
    if (filters) {
      let parsedFilters = {};
      try {
        parsedFilters = JSON.parse(filters);
      } catch {
        return res.status(400).json({ error: 'Invalid filters JSON' });
      }
      data = applyFilters(data, parsedFilters);
    }

    // Calculate statistics before pagination
    const statistics = calculateStatistics(data);

    // Apply sorting
    if (sortBy) {
      data = applySorting(data, sortBy, sortOrder || 'asc');
    }

    // Apply pagination
    const pageNum = Number(page) > 0 ? Number(page) : 1;
    const result = paginate(data, pageNum);

    // Add statistics to response
    res.json({
      ...result,
      statistics
    });
  } catch (error) {
    console.error('Sales API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// =======================
// FILTER OPTIONS ROUTE
// =======================
router.get('/filter-options', (req, res) => {
  try {
    const data = getData();

    if (!Array.isArray(data) || data.length === 0) {
      return res.json({
        regions: [],
        genders: [],
        categories: [],
        paymentMethods: [],
        tags: [],
        ageRange: { min: 0, max: 100 }
      });
    }

    const regions = [...new Set(
      data.map(i => i.customerRegion).filter(v => typeof v === 'string' && v.trim())
    )].sort();

    const genders = [...new Set(
      data.map(i => i.gender).filter(v => typeof v === 'string' && v.trim())
    )].sort();

    const categories = [...new Set(
      data.map(i => i.productCategory).filter(v => typeof v === 'string' && v.trim())
    )].sort();

    const paymentMethods = [...new Set(
      data.map(i => i.paymentMethod).filter(v => typeof v === 'string' && v.trim())
    )].sort();

    const tags = [...new Set(
      data.flatMap(i => {
        if (typeof i.tags !== 'string') return [];
        return i.tags.split(',').map(t => t.trim()).filter(Boolean);
      })
    )].sort();

    // Safe age range calculation
    let minAge = Infinity;
    let maxAge = -Infinity;

    for (const item of data) {
      const age = Number(item.age);
      if (Number.isFinite(age) && age > 0) {
        if (age < minAge) minAge = age;
        if (age > maxAge) maxAge = age;
      }
    }

    if (!Number.isFinite(minAge)) minAge = 0;
    if (!Number.isFinite(maxAge)) maxAge = 100;

    res.json({
      regions,
      genders,
      categories,
      paymentMethods,
      tags,
      ageRange: { min: minAge, max: maxAge }
    });
  } catch (error) {
    console.error('❌ Filter Options Error:', error);
    res.status(500).json({
      error: 'Failed to load filter options',
      message: error.message
    });
  }
});

module.exports = router;
