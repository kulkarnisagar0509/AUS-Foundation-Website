import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { ToastContext } from '../../lib/toast.js'
import './toast.css'

/**
 * Accessible toast notifications for completed actions (a copied link, a sent
 * message). Messages are announced through a polite live region, stay for six
 * seconds, pause while hovered or focused, and can be dismissed. Toasts must
 * only report things that actually happened.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const dismiss = useCallback((id) => setToasts((all) => all.filter((t) => t.id !== id)), [])

  const notify = useCallback((message, tone = 'success') => {
    nextId.current += 1
    const id = nextId.current
    setToasts((all) => [...all.slice(-2), { id, message, tone }])
    return id
  }, [])

  const value = useMemo(() => notify, [notify])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-region" role="status" aria-live="polite" aria-relevant="additions">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onDismiss }) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => onDismiss(toast.id), 6000)
    return () => clearTimeout(timer)
  }, [paused, toast.id, onDismiss])

  const Icon = toast.tone === 'error' ? CircleAlert : CircleCheck

  return (
    <div
      className={`toast toast--${toast.tone}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Icon className="toast__icon" aria-hidden="true" size={20} />
      <p className="toast__message">{toast.message}</p>
      <button type="button" className="toast__close" onClick={() => onDismiss(toast.id)}>
        <X aria-hidden="true" size={18} />
        <span className="visually-hidden">Dismiss notification</span>
      </button>
    </div>
  )
}
