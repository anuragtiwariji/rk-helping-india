import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const counter = useRef(0)

  const push = useCallback((message, tone = 'success') => {
    const id = ++counter.current
    setToasts((prev) => [...prev, { id, message, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }, [])

  const toast = useMemo(
    () => ({
      success: (msg) => push(msg, 'success'),
      error: (msg) => push(msg, 'error'),
      info: (msg) => push(msg, 'info'),
    }),
    [push]
  )

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="anim-pop panel px-4 py-3 text-sm shadow-2xl"
            style={{
              borderColor:
                t.tone === 'error' ? 'rgba(239,68,68,.5)' : t.tone === 'info' ? 'rgba(96,165,250,.5)' : 'rgba(34, 211, 238,.5)',
              background: '#12121a',
              color: '#ececf2',
              minWidth: 240,
            }}
          >
            <span
              className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
              style={{
                background:
                  t.tone === 'error' ? '#ef4444' : t.tone === 'info' ? '#60a5fa' : '#22d3ee',
              }}
            />
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}

export default ToastContext
