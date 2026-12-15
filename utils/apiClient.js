// Small reusable wrapper around Playwright's APIRequestContext.
class ApiClient {
  constructor(request) {
    this.request = request;
  }

  async get(path) {
    return this.request.get(path);
  }

  async post(path, data) {
    return this.request.post(path, { data });
  }

  async getJson(path) {
    const response = await this.get(path);
    return { response, body: await response.json() };
  }
}

module.exports = { ApiClient };
