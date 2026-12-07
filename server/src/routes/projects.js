const express = require('express');
const crypto = require('crypto');
const ProjectBrief = require('../models/ProjectBrief');
const { getDbStatus } = require('../config/db');

const router = express.Router();
const memoryStore = [];

router.get('/', async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const projects = await ProjectBrief.find().sort({ updatedAt: -1 });
      return res.json(projects);
    }
    res.json([...memoryStore].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      const project = await ProjectBrief.findById(id);
      if (!project) return res.status(404).json({ status: 404, code: 'NOT_FOUND', message: 'Project brief not found.' });
      return res.json(project);
    }
    const project = memoryStore.find((p) => p.id === id);
    if (!project) return res.status(404).json({ status: 404, code: 'NOT_FOUND', message: 'Project brief not found.' });
    res.json(project);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const payload = req.body || {};
    if (!payload.title || !payload.originalRequest) {
      return res.status(400).json({
        status: 400,
        code: 'VALIDATION_ERROR',
        message: 'title and originalRequest are required.',
      });
    }

    if (getDbStatus()) {
      const created = await ProjectBrief.create(payload);
      return res.status(201).json(created);
    }

    const now = new Date().toISOString();
    const item = {
      ...payload,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    memoryStore.push(item);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = req.body || {};

    if (getDbStatus()) {
      const updated = await ProjectBrief.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
      if (!updated) return res.status(404).json({ status: 404, code: 'NOT_FOUND', message: 'Project brief not found.' });
      return res.json(updated);
    }

    const idx = memoryStore.findIndex((p) => p.id === id);
    if (idx === -1) return res.status(404).json({ status: 404, code: 'NOT_FOUND', message: 'Project brief not found.' });
    memoryStore[idx] = { ...memoryStore[idx], ...payload, id, updatedAt: new Date().toISOString() };
    res.json(memoryStore[idx]);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      const deleted = await ProjectBrief.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ status: 404, code: 'NOT_FOUND', message: 'Project brief not found.' });
      return res.status(204).send();
    }

    const idx = memoryStore.findIndex((p) => p.id === id);
    if (idx === -1) return res.status(404).json({ status: 404, code: 'NOT_FOUND', message: 'Project brief not found.' });
    memoryStore.splice(idx, 1);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
