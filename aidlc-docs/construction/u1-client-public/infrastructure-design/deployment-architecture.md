# U1 Deployment Architecture

## Deployment Diagram

```mermaid
flowchart TD
    Developer[Developer] --> SourceControl[Source control]
    SourceControl --> BuildPipeline[Static build pipeline]
    BuildPipeline --> StaticOrigin[Static hosting origin]
    StaticOrigin --> Edge[CDN and WAF]
    Edge --> Browser[Guest or staff browser]
    Browser -->|HTTPS credentialed requests| ApiIngress[Backend API ingress]
    Browser -->|Approved payment flow| PaymentProvider[Payment provider]
    Edge --> PlatformLogs[Platform and CDN logs]
    ApiIngress --> BackendServices[Backend services]
```

**Mermaid validation:** The diagram uses `flowchart TD`; every node identifier contains only letters; connections use valid directed arrows; labels contain no quotation marks, arrows, or apostrophes that require escaping.

## Text Alternative

A developer commits U1 source and bundled hotel media to source control. A static build pipeline produces a versioned release that is published to a static-hosting origin. A CDN and WAF deliver that release over HTTPS to guests and staff. The browser calls backend API ingress through explicitly allowed credentialed HTTPS requests and may follow an approved payment-provider flow. CDN/static-host platform logs provide operational signals; backend services remain behind API ingress.

## Component Responsibilities

| Component | Responsibility | Security and availability boundary |
| --- | --- | --- |
| Source control | Stores versioned source, deployment definitions, and first-release bundled hotel media. | Access-controlled; it is not a public asset origin. |
| Static build pipeline | Installs pinned dependencies, runs validation, builds Vite output, and publishes the release artifact. | Receives configuration through protected deployment variables; never exposes secrets to the build output. |
| Static-hosting origin | Retains the deployable static release and supports SPA fallback handling. | Private or origin-restricted behind the CDN where the provider supports it. |
| CDN and WAF | Terminates public delivery, enforces HTTPS, caches immutable hashed assets, applies edge protection, and exposes access/error logs. | Only supported TLS settings and hostnames; entry document cache policy permits timely release activation. |
| Browser client | Renders public, guest, and staff-shell UI; fetches actor context and domain data through API adapters. | Holds no service secrets or bearer tokens; treats route guards as UX only. |
| API ingress | Exposes backend service APIs needed by U1. | Enforces authentication/authorization, explicit CORS allowlists, and credentialed-request policy. |
| Payment provider | Receives approved payment-session browser flow from the payment service. | Not selected by U1; CSP and integration controls add only the provider origin required by the selected backend payment adapter. |
| Platform logs and alarms | Collects static-host/CDN access and error signals and alarms on infrastructure health conditions. | Excludes browser PII/secret telemetry; client-side production telemetry remains deferred. |

## Request and Delivery Paths

1. A release pipeline builds U1 once, assigns it an immutable version, then promotes that artifact into staging or production static hosting.
2. A visitor requests a public, guest, or staff-shell route from the CDN/WAF using HTTPS.
3. The edge serves content-hashed assets from cache and routes client-side navigation to the SPA entry document as needed.
4. The browser invokes only environment-approved backend API origins using HTTPS and credentials where a secure cookie session is required.
5. API ingress validates the request before routing to backend services; U1 never authorizes staff or guest actions itself.
6. A payment-related browser flow uses only the approved payment-provider origin and is governed by the environment CSP.

## Environment Promotion

| Promotion | Required checks | Result |
| --- | --- | --- |
| Development to staging | Automated checks, API contract/adaptor checks, accessibility checks, public/guest E2E checks, staging CSP/CORS review. | A versioned static artifact is available for integrated validation. |
| Staging to production | Successful payment-provider test flow, reviewed runtime origins, rollback artifact retained, and release approval. | The tested artifact is promoted without rebuilding it. |
| Rollback | Verification identifies a release issue. | Re-promote the preceding retained artifact and revalidate entry-document cache behavior. |

## Deployment Is Deferred

This artifact specifies an implementation-ready target but does not provision a cloud account, DNS record, CDN, WAF, storage service, or payment-provider configuration. These are production-impacting changes that require explicit implementation and deployment approval.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
