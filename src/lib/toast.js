import { createContext, useContext } from 'react'

// Context lives apart from the provider component so component files only
// export components (keeps React Fast Refresh reliable).
export const ToastContext = createContext(() => {})

/** Returns notify(message, tone?) for an accessible toast. */
export function useToast() {
  return useContext(ToastContext)
}
