import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

export type ConsultationSource =
  | 'navigation'
  | 'home'
  | 'services'
  | 'transformations'
  | 'insights'
  | 'diagnostic'
  | 'compensation'
  | 'about'
  | 'articles'

export type ConsultationRequest = {
  source: ConsultationSource
  track?: string
  focus?: string
  context?: string
  region?: string
}

type Ctx = {
  open: boolean
  request: ConsultationRequest
  openBooking: (request: ConsultationRequest) => void
  closeBooking: () => void
  routerOpen: boolean
  openConsultationRouter: (request: ConsultationRequest) => void
  closeConsultationRouter: () => void
}
const BookingCtx = createContext<Ctx | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [routerOpen, setRouterOpen] = useState(false)
  const [request, setRequest] = useState<ConsultationRequest>({ source: 'navigation' })
  const openBooking = useCallback((nextRequest: ConsultationRequest) => {
    setRequest(nextRequest)
    setRouterOpen(false)
    setOpen(true)
  }, [])
  const closeBooking = useCallback(() => setOpen(false), [])
  const openConsultationRouter = useCallback((nextRequest: ConsultationRequest) => {
    setRequest(nextRequest)
    setOpen(false)
    setRouterOpen(true)
  }, [])
  const closeConsultationRouter = useCallback(() => setRouterOpen(false), [])

  return (
    <BookingCtx.Provider
      value={{
        open,
        request,
        openBooking,
        closeBooking,
        routerOpen,
        openConsultationRouter,
        closeConsultationRouter,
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
