import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Sparkles, TriangleAlert } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductFx from './ProductFx'
import './ProductTheater.css'

// Teatro 3D de productos: la sección se fija y cada producto entra en escena con su propia demostración.
const ease = [0.16, 1, 0.3, 1]

function Cta({ item, className }) {
  const content = (
    <>
      {item.label} <ArrowUpRight size={16} />
    </>
  )
  if (item.to) {
    return (
      <Link className={className} to={item.to}>
        {content}
      </Link>
    )
  }
  return (
    <a className={className} href={item.href} target="_blank" rel="noopener">
      {content}
    </a>
  )
}

function Scene({ item, index, labels }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 110, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 110, damping: 18 })
  const Icon = item.icon

  return (
    <div
      className="th-scene"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <motion.div className="th-3d" style={{ rotateX: rx, rotateY: ry }}>
        <div className={`th-panel is-front th-panel-${index}`}>
          <div className="th-panel-head">
            <span className="th-panel-icon">
              <Icon size={18} />
            </span>
            <strong>{item.name}</strong>
            <span className="th-live">
              <i /> IA
            </span>
          </div>
          <ProductFx name={item.name} lang={item.lang} />
        </div>
        {item.tech.slice(0, 3).map((t, i) => (
          <motion.span
            key={t}
            className={`th-chip th-chip-${i}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.25, type: 'spring', stiffness: 170, damping: 15 }}
          >
            <Sparkles size={13} /> {t}
          </motion.span>
        ))}
        <span className="th-shadow" />
      </motion.div>
      <span className="th-step">{labels.chapter} {String(index + 1).padStart(2, '0')}</span>
    </div>
  )
}

function Copy({ item, labels }) {
  return (
    <>
      <span className={`pc-status tone-${item.tone}`}>{item.status}</span>
      <p className="th-cat">{item.category}</p>
      <h3 className="th-name">{item.name}</h3>
      <div className="th-before">
        <span>
          <TriangleAlert size={14} /> {labels.before}
        </span>
        <p>{item.problem}</p>
      </div>
      <div className="th-after">
        <span>
          <Sparkles size={14} /> {labels.after}
        </span>
        <p>{item.solution}</p>
      </div>
      <Cta item={item} className="th-cta" />
    </>
  )
}

export default function ProductTheater({ items, labels }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState(1)
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const glowX = useTransform(scrollYProgress, [0, 1], ['20%', '80%'])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const i = Math.min(items.length - 1, Math.floor(p * items.length * 0.999))
    if (i !== active) {
      setDir(i > active ? 1 : -1)
      setActive(i)
    }
  })

  const jump = (i) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + (span * (i + 0.5)) / items.length, behavior: 'smooth' })
  }

  const item = items[active]

  return (
    <>
      {/* Escritorio: escena fijada que cambia con el desplazamiento */}
      <div className="theater" ref={ref} style={{ '--count': items.length }}>
        <div className="theater-sticky">
          <motion.span className="theater-glow" style={{ left: glowX }} aria-hidden="true" />
          <div className="theater-grid">
            <div className="theater-copy" aria-live="polite">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={item.name}
                  custom={dir}
                  initial={{ opacity: 0, y: 40 * dir, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -30 * dir, filter: 'blur(8px)' }}
                  transition={{ duration: 0.55, ease }}
                >
                  <Copy item={item} labels={labels} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="theater-stage">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={item.name}
                  className="theater-stage-inner"
                  initial={{ opacity: 0, rotateY: 70 * dir, z: -400, x: 160 * dir }}
                  animate={{ opacity: 1, rotateY: 0, z: 0, x: 0 }}
                  exit={{ opacity: 0, rotateY: -70 * dir, z: -400, x: -160 * dir }}
                  transition={{ duration: 0.75, ease }}
                >
                  <Scene item={item} index={active} labels={labels} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="theater-ui">
            <div className="theater-tabs" role="tablist">
              {items.map((it, i) => (
                <button
                  key={it.name}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={i === active ? 'is-on' : ''}
                  onClick={() => jump(i)}
                  data-track="demo_play"
                  data-item={it.name}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span> {it.name}
                </button>
              ))}
            </div>
            <div className="theater-progress">
              <motion.i style={{ scaleX: bar }} />
            </div>
          </div>
        </div>
      </div>

      {/* Celular y movimiento reducido: una escena por producto */}
      <div className="theater-stack">
        {items.map((it, i) => (
          <motion.article
            key={it.name}
            className="theater-stack-item"
            initial={{ opacity: 0, y: 40, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease }}
          >
            <Scene item={it} index={i} labels={labels} />
            <div className="theater-copy">
              <Copy item={it} labels={labels} />
            </div>
          </motion.article>
        ))}
      </div>
    </>
  )
}
