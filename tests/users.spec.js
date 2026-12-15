const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');

test.describe('Users API', () => {
  test('GET /users returns a list of users', async ({ request }) => {
    const api = new ApiClient(request);
    const { response, body } = await api.getJson('/users');

    expect(response.status()).toBe(200);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('name');
    expect(body[0]).toHaveProperty('email');
  });

  test('GET /users/1 returns a single user', async ({ request }) => {
    const api = new ApiClient(request);
    const { response, body } = await api.getJson('/users/1');

    expect(response.status()).toBe(200);
    expect(body.id).toBe(1);
    expect(typeof body.name).toBe('string');
    expect(body.email).toContain('@');
  });

  test('GET a non-existent user returns 404', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.get('/users/9999');

    expect(response.status()).toBe(404);
  });
});
