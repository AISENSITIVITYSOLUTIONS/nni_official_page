import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  LineChart,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n/language'
import AutomationEngine from '../components/home/AutomationEngine'
import AiToday from '../components/home/AiToday'
import ProductShowcase from '../components/home/ProductShowcase'

const homeCopy = {
  es: {
    heroEyebrow: 'Inteligencia artificial aplicada a empresas',
    heroTitleA: 'Lo repetitivo se vuelve automático.',
    heroTitleB: 'El tiempo, fácil.',
    heroLead:
      'En NNI creamos productos de IA que atienden clientes, ordenan cobros, redactan acuerdos y reportan por ti, para que tu equipo dedique sus horas a lo que de verdad hace crecer la empresa.',
    primary: 'Ver productos',
    secondary: 'Agendar demostración',
    proof: ['Atención 24/7 con IA', 'Procesos sin captura manual', 'Datos en tiempo real'],
    panelAria: 'Capacidades de Neural Network Initiative',
    panelStatus: 'NNI intelligence layer',
    signals: [
      ['IA aplicada', 'Modelos, asistentes y clasificación inteligente', BrainCircuit],
      ['Datos accionables', 'Indicadores, análisis y tableros ejecutivos', LineChart],
      ['Procesos conectados', 'Automatización, trazabilidad y operación', Network],
    ],
    introEyebrow: 'Qué hacemos',
    introTitle: 'Diseñamos inteligencia institucional, no solo herramientas digitales.',
    introText:
      'Acompañamos a organizaciones que necesitan transformar información dispersa en decisiones, servicios y productos verificables. Combinamos investigación aplicada, diseño de experiencia, ciencia de datos, desarrollo web e inteligencia artificial con una mirada sobria, práctica y responsable.',
    solutionsEyebrow: 'Soluciones principales',
    solutionsTitle: 'Capacidades para pasar del dato al criterio operativo.',
    solutions: [
      {
        icon: BrainCircuit,
        title: 'Modelos de IA aplicados',
        text: 'Diseñamos soluciones que clasifican, predicen, recomiendan y priorizan información institucional con criterios verificables.',
      },
      {
        icon: Workflow,
        title: 'Automatización de procesos',
        text: 'Convertimos flujos dispersos en procesos más claros, trazables y medibles para equipos que necesitan operar mejor.',
      },
      {
        icon: BarChart3,
        title: 'Dashboards estratégicos',
        text: 'Integramos datos, indicadores y visualizaciones para leer riesgos, desempeño y oportunidades en tiempo real.',
      },
      {
        icon: ShieldCheck,
        title: 'Seguridad y trazabilidad',
        text: 'Desarrollamos experiencias de acceso, identidad y control con capas de validación documental, biométrica y operativa.',
      },
    ],
    audiencesEyebrow: 'Para quién trabajamos',
    audiencesTitle: 'Equipos que necesitan reputación, precisión y ejecución.',
    audiences: [
      'Gobiernos y áreas públicas',
      'Empresas y unidades de innovación',
      'Universidades y centros de investigación',
      'Organizaciones sociales y proyectos con impacto',
    ],
    casesEyebrow: 'Casos de uso',
    cases: [
      'Tableros de incidencia delictiva y análisis territorial.',
      'Sistemas de inventario, ventas y administración cotidiana.',
      'Portafolios digitales para reputación artística y profesional.',
      'Prototipos de acceso seguro, QR e identidad institucional.',
    ],
    methodEyebrow: 'Metodología',
    methodTitle: 'Del diagnóstico al producto verificable.',
    method: [
      'Diagnóstico del problema y del flujo de datos.',
      'Prototipo funcional con narrativa visual clara.',
      'Validación técnica, editorial y operativa.',
      'Publicación, capacitación y mejora continua.',
    ],
    ctaEyebrow: 'Conversación inicial',
    ctaTitle: 'Cuéntanos qué decisión, proceso o producto necesita inteligencia aplicada.',
    cta: 'Agendar consulta',
  },
  en: {
    heroEyebrow: 'Artificial intelligence applied to business',
    heroTitleA: 'Repetitive work becomes automatic.',
    heroTitleB: 'Time becomes easy.',
    heroLead:
      'At NNI we build AI products that serve customers, organize payments, draft agreements and report for you, so your team spends its hours on what truly grows the business.',
    primary: 'See products',
    secondary: 'Book a demo',
    proof: ['24/7 AI customer service', 'No manual data entry', 'Real-time data'],
    panelAria: 'Neural Network Initiative capabilities',
    panelStatus: 'NNI intelligence layer',
    signals: [
      ['Applied AI', 'Models, assistants and intelligent classification', BrainCircuit],
      ['Actionable data', 'Indicators, analysis and executive dashboards', LineChart],
      ['Connected processes', 'Automation, traceability and operations', Network],
    ],
    introEyebrow: 'What we do',
    introTitle: 'We design institutional intelligence, not just digital tools.',
    introText:
      'We support organizations that need to turn dispersed information into verifiable decisions, services and products. We combine applied research, experience design, data science, web development and artificial intelligence with a sober, practical and responsible approach.',
    solutionsEyebrow: 'Core solutions',
    solutionsTitle: 'Capabilities that turn data into operational judgment.',
    solutions: [
      {
        icon: BrainCircuit,
        title: 'Applied AI models',
        text: 'We design solutions that classify, predict, recommend and prioritize institutional information with verifiable criteria.',
      },
      {
        icon: Workflow,
        title: 'Process automation',
        text: 'We turn fragmented workflows into clearer, traceable and measurable processes for teams that need to operate better.',
      },
      {
        icon: BarChart3,
        title: 'Strategic dashboards',
        text: 'We integrate data, indicators and visualizations to read risks, performance and opportunities in real time.',
      },
      {
        icon: ShieldCheck,
        title: 'Security and traceability',
        text: 'We develop access, identity and control experiences with documentary, biometric and operational validation layers.',
      },
    ],
    audiencesEyebrow: 'Who we work with',
    audiencesTitle: 'Teams that need reputation, precision and execution.',
    audiences: [
      'Governments and public agencies',
      'Companies and innovation units',
      'Universities and research centers',
      'Social organizations and impact projects',
    ],
    casesEyebrow: 'Use cases',
    cases: [
      'Crime incidence dashboards and territorial analysis.',
      'Inventory, sales and daily administration systems.',
      'Digital portfolios for artistic and professional reputation.',
      'Secure access, QR and institutional identity prototypes.',
    ],
    methodEyebrow: 'Method',
    methodTitle: 'From diagnosis to verifiable product.',
    method: [
      'Problem and data-flow diagnosis.',
      'Functional prototype with a clear visual narrative.',
      'Technical, editorial and operational validation.',
      'Launch, training and continuous improvement.',
    ],
    ctaEyebrow: 'Initial conversation',
    ctaTitle: 'Tell us which decision, process or product needs applied intelligence.',
    cta: 'Schedule a consultation',
  },
}

export default function Home() {
  const { language } = useLanguage()
  const copy = homeCopy[language]
  const reduce = useReducedMotion()
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-backdrop" aria-hidden="true">
          <span className="hero-grid" />
          <span className="hero-scan" />
          <span className="hero-orb" />
        </div>

        <div className="hero-copy">
          <motion.p className="eyebrow" {...rise(0)}>
            {copy.heroEyebrow}
          </motion.p>
          <h1>
            <motion.span className="hero-line" {...rise(0.08)}>
              {copy.heroTitleA}
            </motion.span>
            <motion.span className="hero-line hero-line-accent" {...rise(0.22)}>
              {copy.heroTitleB}
            </motion.span>
          </h1>
          <motion.p className="hero-lead" {...rise(0.36)}>
            {copy.heroLead}
          </motion.p>
          <motion.div className="hero-actions" {...rise(0.48)}>
            <Link className="primary-button" to="/productos">
              {copy.primary} <ArrowRight size={18} />
            </Link>
            <Link className="secondary-button" to="/contacto">
              {copy.secondary}
            </Link>
          </motion.div>
          <motion.ul className="hero-proof" {...rise(0.6)}>
            {copy.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div className="hero-engine" {...rise(0.3)}>
          <AutomationEngine language={language} />
        </motion.div>
      </section>

      <ProductShowcase language={language} />

      <AiToday language={language} />

      <section className="section-grid intro-band">
        <div>
          <p className="eyebrow">{copy.introEyebrow}</p>
          <h2>{copy.introTitle}</h2>
        </div>
        <p>{copy.introText}</p>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">{copy.solutionsEyebrow}</p>
          <h2>{copy.solutionsTitle}</h2>
        </div>
        <div className="cards-grid four">
          {copy.solutions.map((solution) => {
            const Icon = solution.icon
            return (
              <article className="glass-card" key={solution.title}>
                <Icon />
                <h3>{solution.title}</h3>
                <p>{solution.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="content-section split-section">
        <div>
          <p className="eyebrow">{copy.audiencesEyebrow}</p>
          <h2>{copy.audiencesTitle}</h2>
          <div className="tag-list">
            {copy.audiences.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">{copy.casesEyebrow}</p>
          <ul className="check-list">
            {copy.cases.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section split-section">
        <div>
          <p className="eyebrow">{copy.methodEyebrow}</p>
          <h2>{copy.methodTitle}</h2>
        </div>
        <ol className="method-list">
          {copy.method.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow">{copy.ctaEyebrow}</p>
          <h2>{copy.ctaTitle}</h2>
        </div>
        <Link className="primary-button" to="/contacto">
          {copy.cta}
        </Link>
      </section>
    </div>
  )
}
