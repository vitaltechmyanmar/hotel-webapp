import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { LoadingState } from './components/ui/AsyncFeedback'
import { NotFound } from './components/ui/NotFound'
import { ProtectedRoute, SessionContextProvider } from './features/auth/SessionContext'
import { staffRoles, StaffAppShell, StaffPageSkeleton } from './features/staff/StaffShell'

const HomePage = lazy(() => import('./features/public/HomePage').then((module) => ({ default: module.HomePage })))
const RoomCatalogPage = lazy(() => import('./features/rooms/RoomCatalogPage').then((module) => ({ default: module.RoomCatalogPage })))
const AvailabilityPage = lazy(() => import('./features/availability/AvailabilityPage').then((module) => ({ default: module.AvailabilityPage })))
const SignInPage = lazy(() => import('./features/auth/AuthPages').then((module) => ({ default: module.SignInPage })))
const RegistrationPage = lazy(() => import('./features/auth/AuthPages').then((module) => ({ default: module.RegistrationPage })))
const BookingPage = lazy(() => import('./features/booking/BookingPages').then((module) => ({ default: module.BookingPage })))
const BookingOutcome = lazy(() => import('./features/booking/BookingPages').then((module) => ({ default: module.BookingOutcome })))
const ReservationList = lazy(() => import('./features/reservations/ReservationPages').then((module) => ({ default: module.ReservationList })))
const ReservationDetail = lazy(() => import('./features/reservations/ReservationPages').then((module) => ({ default: module.ReservationDetail })))

const Guest = ({ children }: { children: React.ReactNode }) => <ProtectedRoute roles={['guest']}>{children}</ProtectedRoute>
const Staff = () => <ProtectedRoute roles={staffRoles}><StaffAppShell><StaffPageSkeleton /></StaffAppShell></ProtectedRoute>

export const App = () => <SessionContextProvider><ErrorBoundary><AppShell><Suspense fallback={<section className="page"><LoadingState label="Loading page" /></section>}><Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/rooms" element={<RoomCatalogPage />} />
  <Route path="/availability" element={<AvailabilityPage />} />
  <Route path="/sign-in" element={<SignInPage />} />
  <Route path="/register" element={<RegistrationPage />} />
  <Route path="/booking" element={<Guest><BookingPage /></Guest>} />
  <Route path="/booking/confirmation" element={<Guest><BookingOutcome /></Guest>} />
  <Route path="/account/reservations" element={<Guest><ReservationList /></Guest>} />
  <Route path="/account/reservations/:reservationId" element={<Guest><ReservationDetail /></Guest>} />
  <Route path="/staff/*" element={<Staff />} />
  <Route path="/home" element={<Navigate to="/" replace />} />
  <Route path="*" element={<NotFound />} />
</Routes></Suspense></AppShell></ErrorBoundary></SessionContextProvider>
