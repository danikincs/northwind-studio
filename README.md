# Ledgerly

Invoicing and expenses for small studios. A fictional, frontend-only SaaS product built as a realistic test subject for Atlas.

```
npm install
npm run dev     # http://localhost:5173
npm run build
```

- Demo login: `demo@ledgerly.test` / `demo1234`
- Design tokens: `src/styles/tokens.css` (primitives, semantic roles, light and dark)
- UI kit: `src/components/ui/`, shown at `/styleguide`
- Mock data: `src/data/` (no backend, no network calls)

Routes: `/`, `/pricing`, `/features`, `/about`, `/blog`, `/blog/:slug`, `/contact`, `/login`, `/signup`, `/forgot-password`, `/styleguide`, and signed-in `/app` (dashboard), `/app/invoices`, `/app/invoices/:id`, `/app/clients`, `/app/clients/:id`, `/app/expenses`, `/app/reports` (error state), `/app/settings`.
