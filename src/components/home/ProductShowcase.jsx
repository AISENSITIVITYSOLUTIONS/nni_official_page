import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CalendarCheck,
  Fingerprint,
  Home as HomeIcon,
  Layers,
  MessageCircle,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { products, statusTone } from '../../data/products'
import './ProductShowcase.css'

// Vitrina de productos del inicio: ZIA destacado + rejilla con brillo que sigue al cursor.
const ICONS = {
  AllAIs: Layers,
  'Cash-ito': Wallet,
  EasyMeet: CalendarCheck,
  InQilinos: HomeIcon,
  FaceR: Fingerprint,
  'Delitos-SESNSP': BarChart3,
}

const GRID = ['AllAIs', 'Cash-ito', 'EasyMeet', 'InQilinos', 'FaceR', 'Delitos-SESNSP']
const CLIENTS = ['Z e-Scooters', 'La Cantina Artesanal', 'La Camionera', 'Lukas Beeckman', 'Delitos-SESNSP', 'FaceR']

const COPY = {
  es: {
    eyebrow: 'Productos NNI',
    title: 'Inteligencia artificial lista para trabajar en tu empresa.',
    lead: 'Productos propios, construidos y operados por NNI, que convierten horas de trabajo repetitivo en procesos automáticos.',
    featured: 'Producto destacado',
    ziaTitle: 'ZIA, el chatbot con IA que vende y atiende por WhatsApp.',
    ziaPoints: ['Responde las 24 horas con tu catálogo e inventario reales', 'Promociones, políticas y precios siempre actualizados', 'Pasa la conversación a un asesor humano cuando hace falta'],
    ziaCta: 'Solicitar demostración',
    ziaChat: [
      ['in', '¿Tienen envío a Puebla?'],
      ['out', 'Sí, enviamos a todo México. A Puebla llega en 2 a 3 días hábiles.'],
      ['in', 'Perfecto, lo quiero'],
      ['out', 'Listo. Te paso con una asesora para cerrar tu pedido.'],
    ],
    open: 'Conocer',
    request: 'Solicitar acceso',
    all: 'Ver todos los productos',
    trusted: 'Proyectos desarrollados por NNI',
  },
  en: {
    eyebrow: 'NNI products',
    title: 'Artificial intelligence ready to work in your business.',
    lead: 'Products built and operated by NNI that turn hours of repetitive work into automatic processes.',
    featured: 'Featured product',
    ziaTitle: 'ZIA, the AI chatbot that sells and serves on WhatsApp.',
    ziaPoints: ['Answers 24/7 with your real catalog and inventory', 'Promotions, policies and prices always up to date', 'Hands off to a human advisor when needed'],
    ziaCta: 'Request a demo',
    ziaChat: [
      ['in', 'Do you ship to Puebla?'],
      ['out', 'Yes, we ship across Mexico. Puebla takes 2 to 3 business days.'],
      ['in', 'Great, I want it'],
      ['out', 'Done. I’m connecting you with an advisor to close your order.'],
    ],
    open: 'Explore',
    request: 'Request access',
    all: 'See all products',
    trusted: 'Projects built by NNI',
  },
}

function spotlight(event) {
  const el = event.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - r.left}px`)
  el.style.setProperty('--my', `${event.clientY - r.top}px`)
}

export default function ProductShowcase({ language = 'es' }) {
  const copy = COPY[language] ?? COPY.es
  const reduce = useReducedMotion()
  const zia = products.find((p) => p.name === 'ZIA')
  const grid = GRID.map((name) => products.find((p) => p.name === name)).filter(Boolean)
  const reveal = (i = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section className="showcase" id="productos" aria-labelledby="showcase-title">
      <motion.div className="showcase-head" {...reveal()}>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="showcase-title">{copy.title}</h2>
        <p>{copy.lead}</p>
      </motion.div>

      {zia && (
        <motion.article className="zia-card spot" onMouseMove={spotlight} {...reveal(1)}>
          <div className="zia-copy">
            <span className="zia-badge">
              <Bot size={15} /> {copy.featured} · {zia.status[language]}
            </span>
            <h3>{copy.ziaTitle}</h3>
            <ul>
              {copy.ziaPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="zia-actions">
              <Link className="primary-button" to="/contacto">
                {copy.ziaCta} <ArrowRight size={18} />
              </Link>
              <span className="zia-deploy">{zia.deployment?.[language]}</span>
            </div>
          </div>

          <div className="zia-phone" aria-hidden="true">
            <div className="zia-phone-top">
              <span className="demo-avatar">Z</span>
              <div>
                <strong>ZIA</strong>
                <small>WhatsApp Business</small>
              </div>
              <MessageCircle size={18} />
            </div>
            <div className="zia-phone-body">
              {copy.ziaChat.map(([side, text], i) => (
                <motion.p
                  key={text}
                  className={`bubble bubble-${side}`}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: 0.4 + i * 1.1, duration: 0.45 }}
                >
                  {text}
                </motion.p>
              ))}
              <span className="zia-typing">
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
        </motion.article>
      )}

      <div className="showcase-grid">
        {grid.map((p, i) => {
          const Icon = ICONS[p.name] ?? Layers
          const tone = statusTone(p.status)
          const external = p.href && !p.href.includes('nni.ai/contacto')
          const to = p.interest ? `/interes?origen=${p.interest.origen}` : null
          const label = p.interest ? p.interest[language] : copy.open
          const inner = (
            <>
              <span className="pc-top">
                <span className="pc-icon">
                  <Icon size={20} />
                </span>
                <span className={`pc-status tone-${tone}`}>{p.status[language]}</span>
              </span>
              <span className="pc-cat">{p.category[language]}</span>
              <strong className="pc-name">{p.name}</strong>
              <span className="pc-value">{p.value[language]}</span>
              <span className="pc-cta">
                {label} <ArrowUpRight size={16} />
              </span>
            </>
          )
          return (
            <motion.div key={p.name} {...reveal(i % 3)}>
              {to ? (
                <Link className="pc spot" to={to} onMouseMove={spotlight}>
                  {inner}
                </Link>
              ) : external ? (
                <a className="pc spot" href={p.href} target="_blank" rel="noopener" onMouseMove={spotlight}>
                  {inner}
                </a>
              ) : (
                <Link className="pc spot" to="/productos" onMouseMove={spotlight}>
                  {inner}
                </Link>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="showcase-foot">
        <Link className="secondary-button" to="/productos">
          {copy.all} <ArrowRight size={16} />
        </Link>
      </div>

      <div className="marquee" aria-label={copy.trusted}>
        <span className="marquee-label">{copy.trusted}</span>
        <div className="marquee-track">
          <div className="marquee-row">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <span key={`${c}-${i}`} aria-hidden={i >= CLIENTS.length}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
