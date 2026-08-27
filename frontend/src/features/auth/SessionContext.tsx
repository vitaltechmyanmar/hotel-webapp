import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { identityClient } from '../../api/clients'
import type { ActorContext, Role } from '../../domain/models'
import { LoadingState } from '../../components/ui/AsyncFeedback'

interface SessionValue { actor: ActorContext | null; isLoading: boolean; signIn: (email: string, password: string) => Promise<void>; register: (name: string, email: string, password: string) => Promise<void>; signOut: () => void }
const SessionContext = createContext<SessionValue | null>(null)

export const safeDestination = (candidate: unknown, fallback = '/account/reservations'): string => typeof candidate === 'string' && candidate.startsWith('/') && !candidate.startsWith('//') ? candidate : fallback

export const SessionContextProvider = ({ children }: { children: ReactNode }) => {
  const [actor, setActor] = useState<ActorContext | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => { identityClient.getActor().then(setActor).catch(() => setActor(null)).finally(() => setIsLoading(false)) }, [])
  const value = useMemo(() => ({ actor, isLoading, signIn: async (email: string, password: string) => setActor(await identityClient.signIn(email, password)), register: async (name: string, email: string, password: string) => setActor(await identityClient.register(name, email, password)), signOut: () => setActor(null) }), [actor, isLoading])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export const useSession = (): SessionValue => { const value = useContext(SessionContext); if (!value) throw new Error('useSession must be within SessionContextProvider'); return value }

export const ProtectedRoute = ({ children, roles }: { children: ReactNode; roles?: Role[] }) => {
  const { actor, isLoading } = useSession(); const location = useLocation()
  if (isLoading) return <section className="page"><LoadingState label="Checking access" /></section>
  const intended = `${location.pathname}${location.search}`
  if (!actor) return <Navigate to="/sign-in" replace state={{ intended }} />
  if (roles && !roles.some((role) => actor.roles.includes(role))) return <Navigate to="/sign-in" replace state={{ intended }} />
  return <>{children}</>
}

export const SessionRedirect = ({ fallback = '/account/reservations' }: { fallback?: string }) => {
  const location = useLocation()
  return <Navigate to={safeDestination((location.state as { intended?: unknown } | null)?.intended, fallback)} replace />
}
