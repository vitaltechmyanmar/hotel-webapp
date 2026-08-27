import type { ReactNode } from 'react'

interface DialogProps {
  title: string
  onClose: () => void
  children: ReactNode
}

export const Dialog = ({ title, onClose, children }: DialogProps) => (
  <div className="dialog-backdrop" role="presentation">
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className="dialog__heading"><h2 id="dialog-title">{title}</h2><button type="button" onClick={onClose} data-testid="dialog-close-button">Close</button></div>
      {children}
    </section>
  </div>
)
