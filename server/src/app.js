const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');

const healthRoutes = require('./routes/health');
const analysisRoutes = require('./routes/analysis');
const projectsRoutes = require('./routes/projects');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || env.corsOrigins.includes('*') || env.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api', apiLimiter);
app.use('/api/health', healthRoutes);
app.use('/api/analysis', analysisRoutes);
app.use('/api/projects', projectsRoutes);

app.get('/', (req, res) => {
  res.json({
    service: 'BriefReady MERN API',
    status: 'running',
    health: '/api/health',
  });
});

app.use((err, req, res, next) => {
  console.error('[Error]', err.message);
  const status = err.status || 500;
  res.status(status).json({
    status,
    code: err.code || 'INTERNAL_ERROR',
    message: status === 500 ? 'An unexpected server error occurred.' : err.message,
    demoAvailable: true,
    timestamp: new Date().toISOString(),
  });
});

module.exports = app;
