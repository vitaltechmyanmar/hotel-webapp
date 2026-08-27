export const apiFreshnessPolicy = {
  staticContent: 'release-cacheable',
  availability: 'request-fresh',
  reservations: 'request-fresh',
  payment: 'request-fresh',
  automaticRetry: 'idempotent-reads-only',
  writes: 'explicit-user-resubmission-only',
} as const
