# U1 static-site deployment

Build this static React/Vite site with `npm run build` from `frontend/`. Publish the generated `dist/` directory to a versioned static-hosting origin behind a CDN/WAF. This repository does not provision hosting, DNS, CDN/WAF, API gateways, payment accounts, or production configuration.

Configure an SPA fallback so unknown client-side routes return the entry document. Deliver the entry document with revalidation, but cache content-hashed JavaScript, CSS, and media immutably. See `cache-policy.md` and `static-hosting-requirements.md`.

Set only the public build variables in `.env.example`. Backend API CORS must allow the deployed site origin, and cookie-session requests must explicitly support credentials. Align backend CORS allowlists and the final payment provider with the CSP template before release.

Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run test:accessibility`, `npm run test:e2e`, and `npm run build` before release. Chromium is validated locally; see `browser-matrix.md` for the required release matrix.
