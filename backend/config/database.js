const mongoose = require('mongoose');

let isConnected = false;

/**
 * Connect to MongoDB when MONGO_URI is provided.
 * Falls back cleanly to demo mode if unset or unreachable so the app never crashes.
 */
async function connectDatabase() {
  const uri = process.env.MONGO_URI;

  if (!uri || !uri.trim()) {
    console.log('[DB] MONGO_URI not set — running KishanMitre in DEMO DATA mode.');
    isConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 4000
    });
    isConnected = true;
    console.log('[DB] Connected to MongoDB successfully.');
    return true;
  } catch (err) {
    isConnected = false;
    console.warn(`[DB] MongoDB unavailable (${err.message}). Falling back to DEMO DATA mode.`);
    return false;
  }
}

function getDatabaseStatus() {
  return {
    connected: isConnected && mongoose.connection.readyState === 1,
    mode: isConnected && mongoose.connection.readyState === 1 ? 'mongodb' : 'demo'
  };
}

module.exports = {
  connectDatabase,
  getDatabaseStatus
};
