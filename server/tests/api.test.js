const request = require('supertest');
const app = require('../src/app');

describe('BriefReady MERN API', () => {
  test('GET /api/health returns UP status and MERN stack', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('UP');
    expect(res.body.stack).toContain('MERN');
    expect(res.body.demoAvailable).toBe(true);
  });

  test('POST /api/analysis/demo analyzes vague request without hallucinating', async () => {
    const res = await request(app)
      .post('/api/analysis/demo')
      .send({ projectRequest: 'Build a modern website quickly.' });

    expect(res.statusCode).toBe(200);
    expect(res.body.analysisMode).toBe('DEMO');
    expect(res.body.briefSections.timeline).toBe('To be confirmed');
    expect(res.body.briefSections.budget).toBe('To be confirmed');
    expect(Array.isArray(res.body.confirmedRequirements)).toBe(true);
    expect(Array.isArray(res.body.missingRequirements)).toBe(true);
    expect(Array.isArray(res.body.clientQuestions)).toBe(true);
  });

  test('POST /api/analysis/demo rejects empty request', async () => {
    const res = await request(app)
      .post('/api/analysis/demo')
      .send({ projectRequest: '' });

    expect(res.statusCode).toBe(400);
    expect(res.body.code).toBe('VALIDATION_ERROR');
  });

  test('CRUD /api/projects works with in-memory fallback', async () => {
    const createRes = await request(app)
      .post('/api/projects')
      .send({
        title: 'Test MERN Brief',
        originalRequest: 'Build a modern website quickly.',
        analysisMode: 'DEMO',
      });
    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.id;
    expect(id).toBeDefined();

    const listRes = await request(app).get('/api/projects');
    expect(listRes.statusCode).toBe(200);
    expect(listRes.body.some((p) => p.id === id)).toBe(true);

    const updateRes = await request(app)
      .put(`/api/projects/${id}`)
      .send({ title: 'Updated MERN Brief' });
    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.title).toBe('Updated MERN Brief');

    const deleteRes = await request(app).delete(`/api/projects/${id}`);
    expect(deleteRes.statusCode).toBe(204);
  });
});
