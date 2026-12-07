import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'
import NniBadge from '../brand/NniBadge'
import WhatsAppButton from '../whatsapp/WhatsAppButton'
import RouteTracker from '../analytics/RouteTracker'

const navItems = [
  { to: '/', label: { es: 'Inicio', en: 'Home' } },
  { to: '/servicios', label: { es: 'Servicios', en: 'Services' } },
  { to: '/productos', label: { es: 'Productos', en: 'Products' } },
  { to: '/cursos', label: { es: 'Cursos', en: 'Training' } },
  { to: '/publicaciones', label: { es: 'Publicaciones', en: 'Publications' } },
  { to: '/nosotros', label: { es: 'Nosotros', en: 'About' } },
  { to: '/contacto', label: { es: 'Contacto', en: 'Contact' }, cta: true },
]

export default function Layout({ children }) {
  const { language, setLanguage } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const copy = {
    es: {
      homeAria: 'Ir al inicio',
      tagline: 'Inteligencia aplicada',
      navAria: 'Navegación principal',
      languageAria: 'Cambiar idioma',
      menu: 'Abrir menú',
      close: 'Cerrar menú',
    },
    en: {
      homeAria: 'Go to home',
      tagline: 'Applied intelligence',
      navAria: 'Primary navigation',
      languageAria: 'Change language',
      menu: 'Open menu',
      close: 'Close menu',
    },
  }[language]

  return (
    <div className="site-shell">
      <header className={menuOpen ? 'site-header is-open' : 'site-header'}>
        <NavLink className="brand" to="/" aria-label={copy.homeAria}>
          <NniBadge size={54} alt="" />
          <span className="brand-copy">
            <strong>Neural Network Initiative</strong>
            <small>{copy.tagline}</small>
          </span>
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? copy.close : copy.menu}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className="main-nav" id="main-nav" aria-label={copy.navAria}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'nav-link',
                  item.cta ? 'nav-link-cta' : '',
                  isActive ? 'nav-link-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')
              }
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {item.label[language]}
            </NavLink>
          ))}
        </nav>

        <div className="language-switcher" aria-label={copy.languageAria}>
          {['es', 'en'].map((item) => (
            <button
              aria-pressed={language === item}
              className={language === item ? 'language-button language-button-active' : 'language-button'}
              key={item}
              onClick={() => setLanguage(item)}
              type="button"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main className="page-content">{children}</main>
      <WhatsAppButton />
      <RouteTracker />
    </div>
  )
}
