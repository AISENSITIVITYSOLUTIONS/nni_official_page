import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from '../../lib/analytics'

// GA4 registra los cambios de ruta solo; el Meta Pixel necesita un PageView en cada uno.
export default function RouteTracker() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    trackPageView()
  }, [pathname])
  return null
}
