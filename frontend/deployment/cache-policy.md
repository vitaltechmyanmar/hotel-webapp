# Cache policy

- `index.html`: revalidate on every request or use a very short cache lifetime so a newly promoted release is discovered promptly.
- Content-hashed Vite JavaScript, CSS, and bundled media: `Cache-Control: public, max-age=31536000, immutable`.
- API responses for availability, quotes, reservations, and payment state: do not apply static-client caching; backend contracts control request freshness.
- Rollback: promote the previously retained static artifact and verify entry-document revalidation before announcing completion.
