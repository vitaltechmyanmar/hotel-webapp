import { useEffect, useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { operationsClient } from '../../api/clients'
import { ContextFeedback, LoadingState } from '../../components/ui/AsyncFeedback'
import type { Role } from '../../domain/models'
import { useSession } from '../auth/SessionContext'

export const staffRoles: Role[] = ['administrator', 'front-desk', 'housekeeping', 'finance']
interface NavItem { label: string; path: string }

export const StaffAppShell = ({ children }: { children: ReactNode }) => {
  const { actor } = useSession(); const [items, setItems] = useState<NavItem[]>([])
  useEffect(() => { operationsClient.getStaffShell().then(setItems).catch(() => setItems([])) }, [])
  if (!actor) return null
  return <section className="page"><p className="eyebrow">Staff workspace</p><div className="staff-layout"><RoleNavigation actorRoles={actor.roles} items={items} /><section aria-labelledby="staff-content-heading"><h1 id="staff-content-heading">Hotel operations</h1>{children}</section></div></section>
}

export const RoleNavigation = ({ actorRoles, items }: { actorRoles: Role[]; items: NavItem[] }) => <nav className="staff-nav" aria-label="Staff navigation"><h2>Navigation</h2>{items.length ? <ul>{items.map((item) => <li key={item.path}><NavLink to={item.path} data-testid={`staff-navigation-${item.label.toLowerCase()}-link`}>{item.label}</NavLink></li>)}</ul> : <LoadingState label="Loading staff navigation" />}<p>Role access: {actorRoles.join(', ')}</p></nav>

export const StaffPageSkeleton = () => <section className="card"><h2>Workflow coming soon</h2><ContextFeedback tone="info" title="U1 staff shell only">Hotel operations workflows are delivered by their owning units. This route has no operational data or actions.</ContextFeedback></section>
