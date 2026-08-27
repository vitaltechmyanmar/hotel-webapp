# Static hosting requirements

- Configure the hosting origin or edge to return `index.html` for unknown application routes so BrowserRouter navigation works on refresh.
- Cache Vite content-hashed files such as JavaScript, CSS, and media immutably for a long duration. Revalidate `index.html` frequently so a new release becomes discoverable.
- Limit CORS for API calls to approved application origins and explicitly enable credentials only for backend cookie-session endpoints that require them.
- Apply a restrictive Content Security Policy from the deployment tier. Start from `csp-template.txt` once a payment provider and API origin are approved.
- Only `VITE_APP_ENV`, `VITE_API_ORIGIN`, and `VITE_PAYMENT_ORIGIN` are browser-visible build variables. Do not place secrets, tokens, cookie values, payment credentials, or private keys in static-site configuration.
