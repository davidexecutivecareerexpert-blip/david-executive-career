import { createContext, useContext, useState, type ReactNode } from 'react'

type Ctx = { open: boolean; openBooking: (prefill?: string) => void; closeBooking: () => void; prefill: string }
const BookingCtx = createContext<Ctx | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [prefill, setPrefill] = useState('')
  return (
    <BookingCtx.Provider
      value={{
        open,
        prefill,
        openBooking: (p = '') => { setPrefill(p); setOpen(true) },
        closeBooking: () => setOpen(false),
      }}
    >
      {children}
    </BookingCtx.Provider>
  )
}

export function useBooking() {
  const c = useContext(BookingCtx)
  if (!c) throw new Error('useBooking must be used inside BookingProvider')
  return c
}
