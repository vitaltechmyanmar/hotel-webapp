# U1 Infrastructure Design

## Scope and Delivery Decision

U1 is a provider-neutral, production-deployable React, TypeScript, and Vite single-page application. It supports public, guest, and staff-shell routes and is deployable without an always-running frontend server. Actual cloud deployment is intentionally deferred; this design specifies the portable target architecture and required deployment controls.

Each environment is independently deployable:

| Environment | Purpose | Configuration | Release behavior |
| --- | --- | --- | --- |
| Development | Local feature work and automated verification. | Local non-secret API origins and test-provider endpoints. | Runs the Vite development workflow; no production data. |
| Staging | Integrated acceptance and payment-provider test validation. | Staging API origins, test payment configuration, and staging CSP/CORS allowlists. | Deploy a versioned static build for verification. |
| Production | Public booking and staff-shell delivery. | Production API/payment origins, HTTPS-only hostnames, and restrictive CSP/CORS configuration. | Promote a tested, versioned static build after approval. |

## Infrastructure Mapping

| Logical concern | Deployment decision | Rationale |
| --- | --- | --- |
| Frontend runtime | Static-site hosting plus CDN edge delivery. | Route modules compile to static assets; U1 requires no server-side rendering or frontend request process. |
| Build and delivery | Source control triggers a repeatable static build and publishes an immutable release to the static-hosting platform. | Retains an auditable delivery path while remaining cloud-provider neutral. |
| Build artifacts and public media | Source code and curated hotel media are versioned in source control and bundled with each application release. The static-hosting platform retains the published artifact as its CDN origin. | Matches the selected bundled-content lifecycle; media changes require a reviewed application release. |
| SPA routing | Static hosting rewrites unknown client routes to the application entry document without rewriting real static asset paths. | Allows browser routing for public, guest, and staff-shell routes. |
| Dynamic data | Browser calls backend-owned API ingress over HTTPS through U1 adapters. | Inventory, quotes, reservations, payments, actor context, and authorization remain backend-authoritative. |
| Messaging | No browser-owned queue or broker. | U1 makes synchronous API calls; backend services own asynchronous booking, payment, notification, and audit workflows. |
| Network perimeter | HTTPS-only custom frontend and API origins; CDN/WAF protects the public static origin; backend API ingress enforces its own boundary. | Supports public reach, reduces edge abuse risk, and preserves backend separation. |
| Session model | Backend-managed Secure HttpOnly cookies; browser requests use credentials only to explicitly allowed API origins. | No bearer token, payment credential, or session secret is exposed to client storage. |
| Browser policy | Deploy a restrictive CSP, narrow CORS allowlists, and explicit payment-provider origins only when the integration needs them. | Enforces the U1 NFR security pattern. |
| Platform monitoring | CDN/static-host access and error logs plus infrastructure health alarms. Browser diagnostics remain local/development console output only. | Meets the approved first-release observability boundary without adding production client telemetry. |
| Shared platform | U1 has an isolated frontend delivery platform. | The selected strategy defers reusable frontend delivery primitives; no `shared-infrastructure.md` artifact is created for U1. |

## Configuration and Secret Boundary

The static build may contain only public, non-secret configuration such as the environment name, API base origins, and approved public payment-session origin. Values are injected through the deployment pipeline and validated per environment.

The following must never appear in source, compiled assets, public build variables, browser storage, or diagnostics:

- Service credentials, cloud access keys, or signing keys.
- Payment-provider secret keys, webhook secrets, or raw card data.
- Session cookie values, authentication bearer tokens, or personal data.

CSP and CORS configuration must be reviewed as a matching pair: the frontend CSP permits only the static application origin, approved API origins, and required payment origins; API ingress permits credentialed cross-origin requests only from the specific frontend origin for that environment. The backend must apply `Secure`, `HttpOnly`, and an appropriate `SameSite` cookie policy for the selected domain relationship.

## Caching and Release Handling

- Content-hashed JavaScript, CSS, fonts, and immutable image assets receive long-lived immutable CDN caching.
- The HTML application entry document uses short-lived or revalidation-oriented caching so releases activate promptly.
- API responses follow backend cache metadata; availability, quote, reservation, and payment state remain request-fresh or short-lived.
- Publishing a release must invalidate or revalidate only the application entry and changed non-hashed paths. Roll back by promoting the prior static artifact version.

## Deployment Preconditions

1. Build, unit/component, adapter, accessibility, and end-to-end checks pass for the selected release artifact.
2. Environment-specific API, payment, CSP, and CORS origins are reviewed and valid.
3. The production artifact contains no development-only endpoints, mock data, telemetry credentials, or secrets.
4. CDN routing preserves static assets and supports SPA fallback paths.
5. A rollback artifact is retained and its promotion procedure is documented in deployment automation.

## Deferred Decisions

- Selection and provisioning of a specific cloud provider or static-hosting product.
- Shared frontend platform primitives for later units.
- Production browser telemetry, real-user monitoring, distributed tracing, and client performance analytics.
- Dynamic CMS-managed public media; the first release bundles curated media per release.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
