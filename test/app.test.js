const request = require('supertest');
const app = require('../src/app');

describe('API', () => {
  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /words counts words', async () => {
    const res = await request(app).get('/words').query({ text: 'a b a' });
    expect(res.body).toEqual({ a: 2, b: 1 });
  });
});
