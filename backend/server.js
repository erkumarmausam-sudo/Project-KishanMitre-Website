require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const { connectDatabase, getDatabaseStatus } = require('./config/database');
const cropRoutes = require('./routes/cropRoutes');
const forecastRoutes = require('./routes/forecastRoutes');
const mandiRoutes = require('./routes/mandiRoutes');
const transportRoutes = require('./routes/transportRoutes');
const alertRoutes = require('./routes/alertRoutes');
const assistantRoutes = require('./routes/assistantRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// API Health Endpoint
app.get('/api/health', (req, res) => {
  const db = getDatabaseStatus();
  res.json({
    success: true,
    service: 'KishanMitre API',
    status: 'ok',
    mode: db.mode,
    databaseConnected: db.connected,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// Mount API Routes
app.use('/api/crops', cropRoutes);
app.use('/api/forecast', forecastRoutes);
app.use('/api/mandis', mandiRoutes);
app.use('/api/transport', transportRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/assistant', assistantRoutes);

// 404 for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
});

// Serve Static Frontend
app.use(express.static(FRONTEND_DIR));

// Fallback to index.html for non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

// Centralized Error Handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message);
  res.status(status).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

async function startServer() {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log('====================================================');
    console.log('  🌾 KishanMitre Server Running');
    console.log(`  URL : http://localhost:${PORT}`);
    console.log(`  API : http://localhost:${PORT}/api/health`);
    console.log(`  Mode: ${getDatabaseStatus().mode.toUpperCase()}`);
    console.log('====================================================');
  });
}

startServer();
