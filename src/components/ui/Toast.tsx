import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '../../lib/format'
import { Icon, type IconName } from './Icon'
import './Toast.css'

type ToastTone = 'success' | 'error' | 'info'
interface ToastItem {
  id: number
  tone: ToastTone
  title: string
  body?: string
}

interface ToastApi {
  show: (t: Omit<ToastItem, 'id' | 'tone'> & { tone?: ToastTone }) => void
}

const ToastContext = createContext<ToastApi | null>(null)
const icons: Record<ToastTone, IconName> = { success: 'check', error: 'alert', info: 'info' }

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const dismiss = useCallback((id: number) => setItems((l) => l.filter((t) => t.id !== id)), [])
  const api = useMemo<ToastApi>(
    () => ({
      show: ({ tone = 'success', ...t }) => {
        const id = Date.now() + Math.random()
        setItems((l) => [...l, { id, tone, ...t }])
        window.setTimeout(() => dismiss(id), 4200)
      },
    }),
    [dismiss],
  )
  return (
    <ToastContext.Provider value={api}>
      {children}
      {createPortal(
        <div className="toast-region" role="status" aria-live="polite">
          {items.map((t) => (
            <Toast key={t.id} tone={t.tone} title={t.title} body={t.body} onClose={() => dismiss(t.id)} />
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}

export interface ToastProps {
  tone?: ToastTone
  title: string
  body?: string
  onClose?: () => void
}

export function Toast({ tone = 'success', title, body, onClose }: ToastProps) {
  return (
    <div className={cx('toast', `toast--${tone}`)}>
      <span className="toast__icon">
        <Icon name={icons[tone]} size={16} />
      </span>
      <div className="toast__text">
        <strong>{title}</strong>
        {body && <span>{body}</span>}
      </div>
      {onClose && (
        <button type="button" className="toast__close" onClick={onClose} aria-label="Dismiss">
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  )
}
