const express = require('express');
const env = require('../config/env');
const { getDbStatus } = require('../config/db');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    status: 'UP',
    stack: 'MERN (MongoDB, Express, React, Node.js)',
    geminiConfigured: Boolean(env.geminiApiKey),
    demoAvailable: true,
    database: getDbStatus() ? 'connected' : 'in-memory-fallback',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
