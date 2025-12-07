const express = require('express');
const cors = require('cors');
const salesRoutes = require('./routes/sales');
const { loadData } = require('./services/dataService');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', salesRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'Server running' });
});

// ✅ LOAD DATA ONCE, THEN START SERVER
(async () => {
  try {
    await loadData(); // ✅ must be ONE-TIME, NON-RECURSIVE
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to load data:', error);
    process.exit(1);
  }
})();
