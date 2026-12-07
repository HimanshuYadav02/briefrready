const mongoose = require('mongoose');
const env = require('./env');

let isMongoConnected = false;

async function connectDB() {
  if (!env.mongodbUri) {
    console.warn('[DB] No MONGODB_URI configured. Running with in-memory fallback store.');
    isMongoConnected = false;
    return false;
  }

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    console.log('[DB] Connected to MongoDB.');
    return true;
  } catch (err) {
    console.error('[DB] MongoDB connection failed, using in-memory fallback:', err.message);
    isMongoConnected = false;
    return false;
  }
}

function getDbStatus() {
  return isMongoConnected && mongoose.connection.readyState === 1;
}

module.exports = { connectDB, getDbStatus };
