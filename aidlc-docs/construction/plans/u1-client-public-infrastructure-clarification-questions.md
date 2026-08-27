# U1 Infrastructure Design Clarification Questions

## Why Clarification Is Required

The approved release boundary requires a production-deployable application with real payment integration and documented test/live configuration, while deferring actual cloud deployment. The current U1 answers select local/demo-only hosting and omit a frontend runtime, which prevents a coherent deployment architecture.

## Question 1: Release Delivery Target
Which target reconciles U1 delivery infrastructure with the approved production-deployable release boundary?

A) Design a provider-neutral, production-deployable static frontend architecture with local development support and documented test/live configuration; actual cloud deployment remains deferred.

B) Revise the approved project release boundary to local/demo-only hosting with no production-deployable frontend design.

C) Select an AWS-managed static frontend architecture with development, staging, and production environment definitions; actual cloud deployment remains deferred.

X) Other (describe a production-deployable target and whether cloud deployment is deferred after the answer tag below)

[Answer]:A

## Question 2: Frontend Runtime
What concrete runtime should the React/Vite frontend use?

A) Static-site hosting with CDN edge delivery; no always-running frontend server.

B) A containerized Node.js server that serves the frontend.

C) A serverless function that renders each frontend request.

X) Other (describe the runtime, its request model, and why it is needed after the answer tag below)

[Answer]:A

## Question 3: Build Artifact and Public Media Storage
The selected static-site/CDN runtime needs a durable origin for versioned deployment artifacts and configurable public hotel media. Which storage pattern should U1 use?

A) Use versioned object storage or the selected static-hosting platform's equivalent artifact/media store as the CDN origin; source control remains for source files, not deployed artifacts.

B) Use source control as the sole store and have the static-hosting platform build directly from it; public hotel media is versioned and bundled with each application release.

C) Package the public media and build artifacts into a container image, which becomes the CDN origin.

X) Other (describe the artifact origin, media update lifecycle, and CDN integration after the answer tag below)

[Answer]:B

## Answer Validation

- Answers must select one option per question.
- An `X` answer must include the requested detail.
- The selected delivery target must not silently contradict the approved production-deployable release boundary.

## Extension Compliance

| Extension | Status | Applicability | Rationale |
| --- | --- | --- | --- |
| Resiliency Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Security Baseline | Disabled | N/A | Disabled during Requirements Analysis. |
| Property-Based Testing | Disabled | N/A | Disabled during Requirements Analysis. |
