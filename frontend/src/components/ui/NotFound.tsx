import { Link } from 'react-router-dom'

export const NotFound = () => <section className="page not-found"><p className="eyebrow">404</p><h1>Page not found</h1><p>The page you requested is unavailable.</p><Link className="button" to="/" data-testid="not-found-home-link">Return home</Link></section>
