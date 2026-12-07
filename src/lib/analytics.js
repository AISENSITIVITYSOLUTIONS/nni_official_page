// Medición de nni.ai: Google Analytics 4 y, opcionalmente, Meta Pixel.
// Los IDs son públicos (viajan en el JS del sitio). .env permite sustituirlos sin tocar código.
export const GA_ID = import.meta.env.VITE_GA_ID || 'G-2T9YBVZW8W'
export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || ''

// Número de WhatsApp comercial (formato internacional, sin + ni espacios).
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '525537141345'

let ready = false

function loadScript(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

function initGA() {
  if (!GA_ID) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  // La medición mejorada de GA4 registra las vistas de página al cambiar de ruta (historial).
  window.gtag('config', GA_ID)
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`)
}

function initPixel() {
  if (!META_PIXEL_ID || window.fbq) return
  const fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments) }
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
  window._fbq = fbq
  loadScript('https://connect.facebook.net/en_US/fbevents.js')
  fbq('init', META_PIXEL_ID)
  fbq('track', 'PageView')
}

// Eventos de GA4 que tienen equivalente estándar en Meta.
const PIXEL_EVENTS = { generate_lead: 'Lead', whatsapp_click: 'Contact', contact_click: 'Contact' }

export function track(name, params = {}) {
  const data = { ubicacion: window.location.pathname, ...params }
  window.gtag?.('event', name, data)
  if (window.fbq && PIXEL_EVENTS[name]) window.fbq('track', PIXEL_EVENTS[name], data)
}

export function trackPageView() {
  // GA4 cuenta las vistas de página por su cuenta; el Pixel necesita el aviso en cada ruta.
  window.fbq?.('track', 'PageView')
}

export function whatsappUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

// Un solo escuchador para los clics que no necesitan código en cada componente.
function onClick(event) {
  const el = event.target.closest?.('a,button,[data-track]')
  if (!el) return
  if (el.dataset.track) {
    track(el.dataset.track, { item: el.dataset.item || el.textContent.trim().slice(0, 60) })
    return
  }
  const href = el.getAttribute('href') || ''
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return track('whatsapp_click', { origen: el.dataset.origen || 'enlace' })
  if (href.startsWith('tel:')) return track('contact_click', { tipo: 'telefono' })
  if (href.startsWith('mailto:')) return track('contact_click', { tipo: 'correo' })
  if (href === '/contacto' || href.startsWith('/contacto#')) return track('contact_click', { tipo: 'boton', texto: el.textContent.trim().slice(0, 60) })
  if (/^https?:\/\//.test(href)) {
    try {
      const host = new URL(href).hostname
      if (host !== window.location.hostname) track('product_outbound', { destino: host })
    } catch { /* enlace inválido */ }
  }
  if (el.classList.contains('language-button')) track('language_switch', { idioma: el.textContent.trim().toLowerCase() })
}

const started = new WeakSet()
function onFocus(event) {
  const form = event.target.closest?.('form')
  if (!form || started.has(form)) return
  started.add(form)
  track('form_start', { formulario: form.dataset.form || form.className || 'formulario' })
}

export function initAnalytics() {
  if (ready || typeof window === 'undefined') return
  ready = true
  initGA()
  initPixel()
  document.addEventListener('click', onClick, true)
  document.addEventListener('focusin', onFocus)
}
