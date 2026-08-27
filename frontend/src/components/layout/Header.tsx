import { Link, NavLink } from 'react-router-dom'
import { useSession } from '../../features/auth/SessionContext'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Availability', path: '/availability' },
]

export const Header = () => {
  const { actor, isLoading } = useSession()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" data-testid="header-brand-link">Harbor House <span>Hotel</span></Link>
        <nav aria-label="Primary navigation">
          <ul className="nav-list">
            {navigation.map((item) => <li key={item.path}><NavLink to={item.path} data-testid={`header-${item.label.toLowerCase()}-link`}>{item.label}</NavLink></li>)}
          </ul>
        </nav>
        <div className="header-actions">
          {isLoading ? <span aria-live="polite">Checking session</span> : actor ? <Link to="/account/reservations" data-testid="header-reservations-link">My stays</Link> : <Link className="button button--quiet" to="/sign-in" data-testid="header-sign-in-link">Sign in</Link>}
        </div>
      </div>
    </header>
  )
}
