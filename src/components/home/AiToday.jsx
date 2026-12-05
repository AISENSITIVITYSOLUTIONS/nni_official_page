import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { BarChart3, FileText, MessageCircle, NotebookPen } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import './AiToday.css'

// Sección «Lo que la IA hace hoy»: cuatro demostraciones ilustrativas que se reproducen solas.
const COPY = {
  es: {
    eyebrow: 'Lo que la IA hace hoy por tu empresa',
    title: 'Cuatro trabajos que ya no tienen que hacerse a mano.',
    lead: 'No es el futuro. Son tareas que la inteligencia artificial resuelve hoy, todos los días, en empresas como la tuya.',
    note: 'Demostración ilustrativa',
    online: 'en línea',
    tabs: [
      {
        id: 'atiende',
        icon: MessageCircle,
        verb: 'Atiende',
        title: 'Responde a tus clientes a cualquier hora',
        text: 'Un asistente con IA contesta en WhatsApp con tu catálogo, precios y políticas reales, y pasa la conversación a una persona cuando hace falta.',
        product: 'ZIA',
      },
      {
        id: 'lee',
        icon: FileText,
        verb: 'Lee',
        title: 'Convierte documentos en datos listos',
        text: 'Facturas, contratos y formatos se leen solos: la IA extrae los campos, los valida y los deja en tu sistema sin capturar nada.',
        product: 'Cash-ito · InQilinos',
      },
      {
        id: 'anticipa',
        icon: BarChart3,
        verb: 'Anticipa',
        title: 'Ve venir lo que pasará con tus números',
        text: 'Modelos que aprenden de tu historial para proyectar ventas, demanda o riesgos, y avisarte antes de que el problema llegue.',
        product: 'Dashboard Delitos · Tableros NNI',
      },
      {
        id: 'resume',
        icon: NotebookPen,
        verb: 'Resume',
        title: 'Cada reunión termina con acuerdos claros',
        text: 'La IA escucha, resume y asigna responsables y fechas. Nadie vuelve a preguntar «¿qué quedamos?».',
        product: 'Proyectos a la medida NNI',
      },
    ],
    chat: [
      ['in', 'Hola, ¿tienen el modelo Pro en color negro?'],
      ['out', 'Hola, sí. El modelo Pro negro está disponible hoy. ¿Lo quieres con entrega a domicilio o lo recoges en tienda?'],
      ['in', 'A domicilio. ¿Cuánto tarda?'],
      ['out', 'Llega en 24 a 48 horas. Te comparto el enlace de pago y una asesora confirma tu dirección.'],
    ],
    doc: {
      name: 'factura_proveedor.pdf',
      fields: [
        ['RFC emisor', 'XAXX010101000'],
        ['Fecha', '04/12/2026'],
        ['Concepto', 'Mantenimiento mensual'],
        ['Subtotal', '$12,500.00'],
        ['IVA', '$2,000.00'],
        ['Total', '$14,500.00'],
      ],
      status: 'Validada y registrada',
    },
    chart: { real: 'Histórico', fore: 'Proyección IA', alert: 'Pico de demanda previsto: prepara inventario' },
    meeting: {
      lines: ['Revisamos el avance del lanzamiento…', 'Mariana se encarga de las fotos…', 'Lo vemos de nuevo el jueves…'],
      title: 'Acuerdos',
      items: [
        ['Fotos del catálogo', 'Mariana', 'Mar 9'],
        ['Precio final', 'Dirección', 'Mié 10'],
        ['Revisión de avance', 'Todo el equipo', 'Jue 11'],
      ],
    },
  },
  en: {
    eyebrow: 'What AI does for your business today',
    title: 'Four jobs that no longer need to be done by hand.',
    lead: 'This is not the future. These are tasks artificial intelligence solves today, every day, in businesses like yours.',
    note: 'Illustrative demo',
    online: 'online',
    tabs: [
      {
        id: 'atiende',
        icon: MessageCircle,
        verb: 'Serves',
        title: 'Answers your customers at any hour',
        text: 'An AI assistant replies on WhatsApp with your real catalog, prices and policies, and hands the conversation to a person when needed.',
        product: 'ZIA',
      },
      {
        id: 'lee',
        icon: FileText,
        verb: 'Reads',
        title: 'Turns documents into ready-to-use data',
        text: 'Invoices, contracts and forms read themselves: AI extracts the fields, validates them and puts them in your system with no data entry.',
        product: 'Cash-ito · InQilinos',
      },
      {
        id: 'anticipa',
        icon: BarChart3,
        verb: 'Forecasts',
        title: 'See what is coming in your numbers',
        text: 'Models that learn from your history to project sales, demand or risk, and warn you before the problem arrives.',
        product: 'Dashboard Delitos · NNI dashboards',
      },
      {
        id: 'resume',
        icon: NotebookPen,
        verb: 'Summarizes',
        title: 'Every meeting ends with clear agreements',
        text: 'AI listens, summarizes and assigns owners and dates. Nobody asks “what did we agree?” again.',
        product: 'NNI custom projects',
      },
    ],
    chat: [
      ['in', 'Hi, do you have the Pro model in black?'],
      ['out', 'Hi, yes. The black Pro model is available today. Would you like home delivery or in-store pickup?'],
      ['in', 'Delivery. How long does it take?'],
      ['out', 'It arrives in 24 to 48 hours. Here is the payment link, and an advisor will confirm your address.'],
    ],
    doc: {
      name: 'supplier_invoice.pdf',
      fields: [
        ['Issuer tax ID', 'XAXX010101000'],
        ['Date', '12/04/2026'],
        ['Item', 'Monthly maintenance'],
        ['Subtotal', '$12,500.00'],
        ['VAT', '$2,000.00'],
        ['Total', '$14,500.00'],
      ],
      status: 'Validated and recorded',
    },
    chart: { real: 'History', fore: 'AI forecast', alert: 'Demand peak ahead: prepare inventory' },
    meeting: {
      lines: ['We reviewed the launch progress…', 'Mariana takes care of the photos…', 'We meet again on Thursday…'],
      title: 'Agreements',
      items: [
        ['Catalog photos', 'Mariana', 'Tue 9'],
        ['Final price', 'Management', 'Wed 10'],
        ['Progress review', 'Whole team', 'Thu 11'],
      ],
    },
  },
}

const DURATION = 8000
const ease = [0.22, 1, 0.36, 1]

function ChatDemo({ lines, online }) {
  return (
    <div className="demo-chat">
      <div className="demo-chat-head">
        <span className="demo-avatar">Z</span>
        <div>
          <strong>ZIA</strong>
          <small>{online}</small>
        </div>
      </div>
      <div className="demo-chat-body">
        {lines.map(([side, text], i) => (
          <motion.p
            key={text}
            className={`bubble bubble-${side}`}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3 + i * 1.5, duration: 0.45, ease }}
          >
            {text}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

function DocDemo({ doc }) {
  return (
    <div className="demo-doc">
      <div className="demo-doc-paper">
        <span className="demo-doc-name">
          <FileText size={14} /> {doc.name}
        </span>
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ width: `${55 + ((i * 37) % 40)}%` }} />
        ))}
        <motion.span
          className="demo-doc-scan"
          initial={{ top: '8%' }}
          animate={{ top: ['8%', '92%', '8%'] }}
          transition={{ duration: 3.2, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>
      <div className="demo-doc-fields">
        {doc.fields.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.45, duration: 0.4, ease }}
          >
            <span>{k}</span>
            <b>{v}</b>
          </motion.div>
        ))}
        <motion.p
          className="demo-ok"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + doc.fields.length * 0.45 + 0.2 }}
        >
          ✓ {doc.status}
        </motion.p>
      </div>
    </div>
  )
}

const REAL = [52, 58, 55, 63, 61, 70, 68, 76]
const FORE = [76, 82, 91, 104]

function ChartDemo({ chart }) {
  const w = 460
  const h = 220
  const max = 115
  const step = w / (REAL.length + FORE.length - 1)
  const pt = (v, i) => `${(i * step).toFixed(1)},${(h - (v / max) * h).toFixed(1)}`
  const real = REAL.map(pt).join(' ')
  const fore = FORE.map((v, i) => pt(v, i + REAL.length - 1)).join(' ')
  const area = `0,${h} ${real} ${(step * (REAL.length - 1)).toFixed(1)},${h}`
  const peak = pt(FORE[FORE.length - 1], REAL.length + FORE.length - 2).split(',')
  return (
    <div className="demo-chart">
      <svg viewBox={`-10 -10 ${w + 20} ${h + 20}`} role="presentation">
        {[0.25, 0.5, 0.75].map((r) => (
          <line key={r} x1="0" x2={w} y1={h * r} y2={h * r} className="grid" />
        ))}
        <motion.polygon points={area} className="area" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
        <motion.polyline
          points={real}
          className="real"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
        <motion.polyline
          points={fore}
          className="fore"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 1.6, duration: 1.4, ease: 'easeInOut' }}
        />
        <motion.circle
          cx={peak[0]}
          cy={peak[1]}
          r="7"
          className="peak"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.4, 1] }}
          transition={{ delay: 3, duration: 0.6 }}
        />
      </svg>
      <div className="demo-chart-legend">
        <span className="lg-real">{chart.real}</span>
        <span className="lg-fore">{chart.fore}</span>
      </div>
      <motion.p className="demo-alert" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4 }}>
        {chart.alert}
      </motion.p>
    </div>
  )
}

function MeetingDemo({ meeting }) {
  return (
    <div className="demo-meeting">
      <div className="demo-wave" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <motion.i
            key={i}
            animate={{ scaleY: [0.3, 1, 0.45, 0.8, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: (i % 7) * 0.12 }}
          />
        ))}
      </div>
      <div className="demo-transcript">
        {meeting.lines.map((l, i) => (
          <motion.p key={l} initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} transition={{ delay: 0.3 + i * 0.7 }}>
            {l}
          </motion.p>
        ))}
      </div>
      <div className="demo-agreements">
        <strong>{meeting.title}</strong>
        {meeting.items.map(([what, who, when], i) => (
          <motion.div
            key={what}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4 + i * 0.6, ease }}
          >
            <span>✓ {what}</span>
            <em>{who}</em>
            <b>{when}</b>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function AiToday({ language = 'es' }) {
  const copy = COPY[language] ?? COPY.es
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.35 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const running = inView && !paused && !reduce

  useEffect(() => {
    if (!running) return undefined
    const id = window.setTimeout(() => setActive((a) => (a + 1) % copy.tabs.length), DURATION)
    return () => window.clearTimeout(id)
  }, [active, running, copy.tabs.length])

  const tab = copy.tabs[active]

  return (
    <section className="ai-today" ref={ref} aria-labelledby="ai-today-title">
      <div className="ai-today-head">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="ai-today-title">{copy.title}</h2>
        <p>{copy.lead}</p>
      </div>

      <div className="ai-today-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="ai-today-tabs" role="tablist">
          {copy.tabs.map((item, i) => {
            const Icon = item.icon
            const on = i === active
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={on ? 'ai-tab is-on' : 'ai-tab'}
                onClick={() => setActive(i)}
              >
                <span className="ai-tab-top">
                  <Icon size={18} />
                  <b>{item.verb}</b>
                </span>
                <span className="ai-tab-title">{item.title}</span>
                {on && (
                  <span className="ai-tab-bar">
                    <motion.i
                      key={`${active}-${running}`}
                      initial={{ width: '0%' }}
                      animate={{ width: running ? '100%' : '0%' }}
                      transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
                    />
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="ai-today-panel" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + language}
              className="ai-today-panel-inner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease }}
            >
              <div className="ai-today-copy">
                <h3>{tab.title}</h3>
                <p>{tab.text}</p>
                <span className="ai-today-product">
                  NNI · <b>{tab.product}</b>
                </span>
              </div>
              <div className="ai-today-demo">
                <span className="ai-today-note">{copy.note}</span>
                {tab.id === 'atiende' && <ChatDemo lines={copy.chat} online={copy.online} />}
                {tab.id === 'lee' && <DocDemo doc={copy.doc} />}
                {tab.id === 'anticipa' && <ChartDemo chart={copy.chart} />}
                {tab.id === 'resume' && <MeetingDemo meeting={copy.meeting} />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
