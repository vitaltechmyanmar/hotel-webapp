import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'

interface AppShellProps {
  children: ReactNode
}

export const AppShell = ({ children }: AppShellProps) => (
  <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header />
    <main id="main-content" className="main-content" tabIndex={-1}>{children}</main>
    <Footer />
  </div>
)
