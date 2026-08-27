# Infrastructure Design Plan: U1 Client Foundation and Public Experience

## Scope

This plan maps the React, TypeScript, and Vite client into deployable frontend infrastructure. U1 serves public, guest, and staff-shell routes; delivers responsive static assets; calls backend-owned APIs through adapters; relies on secure HttpOnly cookie sessions; and applies a restrictive content security policy at deployment time.

No infrastructure provider, environment topology, public origin model, delivery platform, monitoring platform, or shared frontend-platform ownership has been selected. These decisions must be resolved before the infrastructure artifacts are generated.

## Planning Questions

### Question 1: Deployment Environment
Which delivery target should the first release design for?

A) AWS-managed frontend delivery with separate development, staging, and production environments; deployment execution remains deferred.

B) Provider-neutral container or static-host design with documented environment variables; select a cloud provider later.

C) Local/demo hosting only for the first release.

X) Other (please describe after the answer tag below)

[Answer]:A

### Question 2: Compute Infrastructure
What runtime model should host the U1 frontend?

A) Static-site hosting with CDN edge delivery; no always-running frontend server.

B) A containerized Node.js server that renders and serves the frontend.

C) A serverless function that renders each frontend request.

X) Other (please describe after the answer tag below)

[Answer]:A

### Question 3: Storage Infrastructure
How should frontend build artifacts and public media be stored?

A) Versioned object storage for immutable build assets and configurable public hotel media; assets are delivered through the CDN.

B) Store all frontend assets in the source-control repository and serve them directly from the application runtime.

C) Embed all media as base64 data in the JavaScript bundle.

X) Other (please describe after the answer tag below)

[Answer]:B

### Question 4: Messaging Infrastructure
Does U1 require an asynchronous messaging service in its frontend deployment?

A) No. U1 calls backend APIs synchronously; Booking, Payment/Notification, and other services own asynchronous workflows.

B) Yes. Add a client-managed queue for offline or deferred browser requests.

C) Yes. Add an event broker directly to the frontend delivery stack.

X) Other (please describe after the answer tag below)

[Answer]:A

### Question 5: Networking Infrastructure
How should the public frontend origin communicate with backend APIs while preserving secure cookie sessions?

A) Use HTTPS-only custom frontend and API origins behind CDN/WAF and API ingress, with explicit CORS allowlists, credentialed requests, and CSP `connect-src` values for only the approved API/payment origins.

B) Call any API origin directly from the browser with permissive cross-origin access.

C) Deploy only on HTTP until the application has live traffic.

X) Other (please describe after the answer tag below)

[Answer]:A

### Question 6: Monitoring Infrastructure
What operational visibility should this frontend deployment include in the first release?

A) Platform/CDN access and error logs with infrastructure health alarms; retain U1 browser diagnostics as local/development console output only, as approved.

B) Full client telemetry, real-user monitoring, tracing, and performance analytics in this release.

C) No platform logs, metrics, or alarms until after launch.

X) Other (please describe after the answer tag below)

[Answer]:A

### Question 7: Shared Infrastructure
How should U1 relate to future frontend and platform units?

A) Establish shared frontend delivery primitives—DNS/domain naming, CDN/WAF, artifact storage, deployment pipeline conventions, and secrets/config management—while isolating U1 artifacts and environments.

B) Provision a completely isolated delivery platform for U1 with no reusable frontend infrastructure.

C) Delay all shared platform decisions until every unit is implemented.

X) Other (please describe after the answer tag below)

[Answer]:B

## Execution Checklist

- [x] Analyze U1 functional and NFR designs and identify deployment constraints.
- [x] Evaluate deployment environment, compute, storage, messaging, networking, monitoring, and shared-infrastructure categories.
- [x] Validate all answers and resolve ambiguity.
- [x] Generate U1 infrastructure design.
- [x] Generate U1 deployment architecture.
- [x] Generate shared infrastructure documentation if selected. Not selected; U1 uses an isolated platform.
- [x] Present infrastructure design for explicit approval.

## Artifact Commitments

- [x] `aidlc-docs/construction/u1-client-public/infrastructure-design/infrastructure-design.md`
- [x] `aidlc-docs/construction/u1-client-public/infrastructure-design/deployment-architecture.md`
- [x] `aidlc-docs/construction/shared-infrastructure.md` if Question 7 selects shared infrastructure. Not selected.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
