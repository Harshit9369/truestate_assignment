require('dotenv').config();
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
    await loadData(); // Connects to MongoDB and imports CSV if needed
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to initialize:', error);
    process.exit(1);
  }
})();
