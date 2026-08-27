import { Component, type ErrorInfo, type ReactNode } from 'react'

interface State { hasError: boolean }

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State { return { hasError: true } }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) console.error('Client render failure', { message: error.message, componentStack: info.componentStack })
  }

  render(): ReactNode {
    if (this.state.hasError) return <main className="page"><ContextFallback /></main>
    return this.props.children
  }
}

const ContextFallback = () => <section className="feedback feedback--error" role="alert"><h1>We could not display this page</h1><p>Please return home and try again.</p></section>
