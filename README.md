# API Testing JavaScript Framework

API testing framework using JavaScript and Playwright Test with reusable helpers, assertions and GitHub Actions CI. Tests run against the public JSONPlaceholder test API (https://jsonplaceholder.typicode.com) — no API keys or personal data are needed.

## What is tested

- `GET /users` — status 200, non-empty list, expected fields
- `GET /users/1` — status 200 and single-user fields
- `GET /users/9999` — negative test expecting 404
- `GET /posts/1` — status 200 and post fields
- `POST /posts` — status 201 and echoed title/body/userId

## Tech stack

- JavaScript (Node.js 20)
- Playwright Test (`@playwright/test`) APIRequestContext
- GitHub Actions

## Project structure

```text
api-testing-javascript-framework/
├── tests/
│   ├── users.spec.js
│   └── posts.spec.js
├── utils/
│   └── apiClient.js
├── playwright.config.js
├── package.json
└── .github/workflows/api-tests.yml
```

## Setup and running tests

```bash
npm install
npm test
npm run test:users
npm run test:posts
```

No browser download is required because these are API tests.

## Configuration

- `BASE_URL` — API base URL (default: `https://jsonplaceholder.typicode.com`)

## CI

GitHub Actions installs Node.js and dependencies, then runs `npm test` on every push and pull request to `main`.

## Live test report

Latest API HTML report (tests run against the JSONPlaceholder test API), published to GitHub Pages on every push to `main`: https://saikumar-perumalla.github.io/api-testing-javascript-framework/


## Future improvements

- Add PUT/PATCH/DELETE tests
- Add response-time assertions
- Add schema validation for response bodies
