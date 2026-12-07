# Mini Shop (app only)

A tiny shop used to practise QA automation with Playwright and CI.
This is only the application. The tests, the Playwright setup and the CI pipeline are yours to build.

```bash
npm install
npm start        # http://localhost:3000
```

Needs Node.js 20 or newer.

## What is in here

- `public/`: the web page (HTML, CSS, JavaScript)
- `server.js`: the API (`/api/products`, `/api/quote`, `/api/orders`, `/api/health`)
- `src/lib/pricing.js`: the pricing rules

Prices are in cents on the server and shown in dollars on the page.
