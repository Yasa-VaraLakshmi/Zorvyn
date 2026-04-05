const request = require('supertest');
const app = require('../src/index'); // will start server on PORT env 0, but we export app? adjust below
const request = require('supertest');
const app = require('../src/index');

describe('Auth endpoints', () => {
  it('rejects login with missing fields', async () => {
    const res = await request(app).post('/auth/login').send({});
    expect(res.status).toBe(422);
  });
});
