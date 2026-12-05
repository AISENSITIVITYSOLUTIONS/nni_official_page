import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Clock3, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import NniBadge from '../brand/NniBadge'
import './AutomationEngine.css'

// Motor visual del inicio: cada tarea manual entra al núcleo NNI y sale resuelta por un producto.
const TASKS = {
  es: [
    { task: 'Responder 120 mensajes de WhatsApp', product: 'ZIA', minutes: 95 },
    { task: 'Comparar respuestas de 4 modelos de IA', product: 'AllAIs', minutes: 40 },
    { task: 'Cuadrar la caja del día', product: 'Cash-ito', minutes: 35 },
    { task: 'Llenar el cupo de un encuentro', product: 'EasyMeet', minutes: 45 },
    { task: 'Cobrar rentas y registrar pagos', product: 'InQilinos', minutes: 50 },
    { task: 'Validar identidad en la entrada', product: 'FaceR', minutes: 25 },
    { task: 'Actualizar inventario y ventas', product: 'La Cantina', minutes: 30 },
    { task: 'Armar reporte de incidencia', product: 'Dashboard Delitos', minutes: 60 },
  ],
  en: [
    { task: 'Answer 120 WhatsApp messages', product: 'ZIA', minutes: 95 },
    { task: 'Compare answers from 4 AI models', product: 'AllAIs', minutes: 40 },
    { task: 'Close the daily cash count', product: 'Cash-ito', minutes: 35 },
    { task: 'Fill a meetup to capacity', product: 'EasyMeet', minutes: 45 },
    { task: 'Collect rent and log payments', product: 'InQilinos', minutes: 50 },
    { task: 'Verify identity at the door', product: 'FaceR', minutes: 25 },
    { task: 'Update inventory and sales', product: 'La Cantina', minutes: 30 },
    { task: 'Build an incident report', product: 'Dashboard Delitos', minutes: 60 },
  ],
}

const LABELS = {
  es: {
    title: 'Motor de automatización NNI',
    live: 'En vivo',
    manual: 'Trabajo repetitivo',
    auto: 'Resuelto con IA',
    hours: 'horas devueltas a tu equipo',
    done: 'tareas automatizadas',
    by: 'por',
  },
  en: {
    title: 'NNI automation engine',
    live: 'Live',
    manual: 'Repetitive work',
    auto: 'Solved with AI',
    hours: 'hours returned to your team',
    done: 'tasks automated',
    by: 'by',
  },
}

const VISIBLE = 3
const TICK_MS = 1900

export default function AutomationEngine({ language = 'es' }) {
  const reduce = useReducedMotion()
  const tasks = TASKS[language] ?? TASKS.es
  const t = LABELS[language] ?? LABELS.es
  const [step, setStep] = useState(VISIBLE)

  useEffect(() => {
    if (reduce) return undefined
    const id = window.setInterval(() => setStep((s) => s + 1), TICK_MS)
    return () => window.clearInterval(id)
  }, [reduce])

  const at = (i) => ({ ...tasks[((i % tasks.length) + tasks.length) % tasks.length], key: i })
  const pending = Array.from({ length: VISIBLE }, (_, k) => at(step + k))
  const solved = Array.from({ length: VISIBLE }, (_, k) => at(step - 1 - k))
  const minutesSaved = Array.from({ length: step }, (_, i) => at(i).minutes).reduce((a, b) => a + b, 0)
  const hours = (minutesSaved / 60).toFixed(1)

  return (
    <div className="engine" role="img" aria-label={`${t.title}: ${t.manual} → ${t.auto}`}>
      <div className="engine-head">
        <span className="engine-title">
          <Sparkles size={15} /> {t.title}
        </span>
        <span className="engine-live">
          <i /> {t.live}
        </span>
      </div>

      <div className="engine-body">
        <div className="engine-lane engine-lane-in">
          <p className="engine-lane-label">{t.manual}</p>
          <AnimatePresence initial={false} mode="popLayout">
            {pending.map((item, idx) => (
              <motion.div
                layout
                key={item.key}
                className="engine-chip is-manual"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1 - idx * 0.22, y: 0 }}
                exit={{ opacity: 0, x: 70, scale: 0.85, filter: 'blur(4px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <Clock3 size={14} />
                <span>{item.task}</span>
                <em>{item.minutes} min</em>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="engine-core" aria-hidden="true">
          <motion.span
            key={step}
            className="engine-pulse"
            initial={{ scale: 0.6, opacity: 0.75 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          <span className="engine-ring engine-ring-a" />
          <span className="engine-ring engine-ring-b" />
          <NniBadge size={86} alt="" />
          <span className="engine-beam engine-beam-in" />
          <span className="engine-beam engine-beam-out" />
        </div>

        <div className="engine-lane engine-lane-out">
          <p className="engine-lane-label">{t.auto}</p>
          <AnimatePresence initial={false} mode="popLayout">
            {solved.map((item, idx) => (
              <motion.div
                layout
                key={item.key}
                className="engine-chip is-auto"
                initial={{ opacity: 0, x: -60, scale: 0.9 }}
                animate={{ opacity: 1 - idx * 0.22, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <Check size={14} />
                <span>{item.task}</span>
                <em>
                  {t.by} <b>{item.product}</b>
                </em>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="engine-foot">
        <div>
          <motion.strong key={hours} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            {hours}
          </motion.strong>
          <span>{t.hours}</span>
        </div>
        <div>
          <strong>{step}</strong>
          <span>{t.done}</span>
        </div>
        <div className="engine-meter" aria-hidden="true">
          <motion.i animate={{ width: `${Math.min(100, (minutesSaved % 480) / 4.8)}%` }} transition={{ duration: 0.8 }} />
        </div>
      </div>
    </div>
  )
}
