const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../utils/apiClient');

test.describe('Posts API', () => {
  test('GET /posts/1 returns a single post', async ({ request }) => {
    const api = new ApiClient(request);
    const { response, body } = await api.getJson('/posts/1');

    expect(response.status()).toBe(200);
    expect(body.id).toBe(1);
    expect(typeof body.title).toBe('string');
    expect(typeof body.body).toBe('string');
    expect(body).toHaveProperty('userId');
  });

  test('POST /posts creates a post and echoes the fields', async ({ request }) => {
    const api = new ApiClient(request);
    const payload = {
      title: 'API testing with Playwright',
      body: 'Created from an automated API test.',
      userId: 1,
    };

    const response = await api.post('/posts', payload);
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
    expect(body.userId).toBe(payload.userId);
    expect(body).toHaveProperty('id');
  });
});
