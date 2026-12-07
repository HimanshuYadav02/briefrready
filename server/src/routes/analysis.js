const express = require('express');
const { analyzeDemo } = require('../services/demoAnalysisEngine');
const { analyzeWithGemini } = require('../services/geminiService');

const router = express.Router();

function validateRequest(req, res) {
  const { projectRequest } = req.body || {};
  if (!projectRequest || typeof projectRequest !== 'string' || projectRequest.trim().length < 3) {
    res.status(400).json({
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'projectRequest must be a non-empty string with at least 3 characters.',
      demoAvailable: true,
    });
    return null;
  }
  if (projectRequest.length > 8000) {
    res.status(400).json({
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'projectRequest must not exceed 8000 characters.',
      demoAvailable: true,
    });
    return null;
  }
  return projectRequest.trim();
}

router.post('/', async (req, res, next) => {
  try {
    const projectRequest = validateRequest(req, res);
    if (!projectRequest) return;

    const result = await analyzeWithGemini(projectRequest);
    res.json(result);
  } catch (err) {
    if (err.code === 'MISSING_API_KEY') {
      return res.status(503).json({
        status: 503,
        code: 'GEMINI_NOT_CONFIGURED',
        message: err.message,
        demoAvailable: true,
      });
    }
    next(err);
  }
});

router.post('/demo', (req, res) => {
  const projectRequest = validateRequest(req, res);
  if (!projectRequest) return;

  const result = analyzeDemo(projectRequest);
  res.json(result);
});

module.exports = router;
