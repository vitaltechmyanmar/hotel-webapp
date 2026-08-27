import type { ReactNode } from 'react'

interface FeedbackProps {
  tone?: 'error' | 'warning' | 'success' | 'info'
  title: string
  children?: ReactNode
}

export const ContextFeedback = ({ tone = 'info', title, children }: FeedbackProps) => (
  <section className={`feedback feedback--${tone}`} role={tone === 'error' ? 'alert' : 'status'} aria-live="polite">
    <strong>{title}</strong>{children ? <div>{children}</div> : null}
  </section>
)

export const LoadingState = ({ label = 'Loading' }: { label?: string }) => <p className="loading-state" role="status" aria-live="polite"><span aria-hidden="true">…</span> {label}</p>

export const EmptyState = ({ title, children }: { title: string; children?: ReactNode }) => <section className="empty-state"><h2>{title}</h2>{children}</section>
