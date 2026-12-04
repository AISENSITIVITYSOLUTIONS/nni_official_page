import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n/language'
import AutomationEngine from '../components/home/AutomationEngine'
import AiToday from '../components/home/AiToday'
import ProductShowcase from '../components/home/ProductShowcase'
import '../components/home/HomeClosing.css'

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
    manifestoAria: 'Nuestra visión',
    manifesto: [
      'Tu equipo no nació para copiar y pegar.',
      'Ni para contestar la misma pregunta cien veces.',
      'Ni para cuadrar hojas de cálculo a medianoche.',
      'Deja lo repetitivo a la IA. Recupera tu tiempo.',
    ],
    methodEyebrow: 'Cómo trabajamos',
    methodTitle: 'De la tarea repetitiva a la automatización, en cuatro pasos.',
    method: [
      ['Diagnóstico', 'Identificamos qué tareas consumen más horas y dónde la IA genera más valor.'],
      ['Prototipo', 'Construimos una versión funcional con tus datos reales para que la veas trabajar.'],
      ['Implementación', 'Conectamos el producto a tus canales, sistemas y equipo, con seguridad y trazabilidad.'],
      ['Mejora continua', 'Medimos resultados, capacitamos a tu equipo y ajustamos el modelo con el uso.'],
    ],
    audiencesEyebrow: 'Para',
    audiences: ['Empresas y comercios', 'Gobiernos y áreas públicas', 'Universidades', 'Organizaciones sociales'],
    ctaEyebrow: 'Empecemos',
    ctaTitle: '¿Qué tarea repetitiva quieres dejar de hacer?',
    ctaLead: 'Cuéntanos en una conversación de 30 minutos y te mostramos cómo se vería automatizada.',
    cta: 'Agendar demostración',
    ctaSecondary: 'Ver productos',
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
    manifestoAria: 'Our vision',
    manifesto: [
      'Your team was not born to copy and paste.',
      'Nor to answer the same question a hundred times.',
      'Nor to reconcile spreadsheets at midnight.',
      'Leave the repetitive to AI. Get your time back.',
    ],
    methodEyebrow: 'How we work',
    methodTitle: 'From repetitive task to automation, in four steps.',
    method: [
      ['Assessment', 'We identify which tasks consume the most hours and where AI adds the most value.'],
      ['Prototype', 'We build a working version with your real data so you can see it in action.'],
      ['Implementation', 'We connect the product to your channels, systems and team, securely and traceably.'],
      ['Continuous improvement', 'We measure results, train your team and tune the model with use.'],
    ],
    audiencesEyebrow: 'For',
    audiences: ['Businesses and retailers', 'Governments and public agencies', 'Universities', 'Social organizations'],
    ctaEyebrow: "Let's start",
    ctaTitle: 'Which repetitive task do you want to stop doing?',
    ctaLead: 'Tell us in a 30-minute conversation and we will show you what it looks like automated.',
    cta: 'Book a demo',
    ctaSecondary: 'See products',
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

      <section className="manifesto" aria-label={copy.manifestoAria}>
        {copy.manifesto.map((line, i) => (
          <motion.p
            key={line}
            className={i === copy.manifesto.length - 1 ? 'is-accent' : ''}
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0.12, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { amount: 0.8 },
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            {line}
          </motion.p>
        ))}
      </section>

      <section className="steps" aria-labelledby="steps-title">
        <div className="steps-head">
          <p className="eyebrow">{copy.methodEyebrow}</p>
          <h2 id="steps-title">{copy.methodTitle}</h2>
        </div>
        <ol className="steps-list">
          {copy.method.map(([title, text], i) => (
            <motion.li
              key={title}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 26 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.4 },
                    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
                  })}
            >
              <span className="steps-num">{String(i + 1).padStart(2, '0')}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
        <div className="steps-audience">
          <span>{copy.audiencesEyebrow}</span>
          {copy.audiences.map((item) => (
            <em key={item}>{item}</em>
          ))}
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-cta-title">
        <span className="final-cta-glow" aria-hidden="true" />
        <p className="eyebrow">{copy.ctaEyebrow}</p>
        <h2 id="final-cta-title">{copy.ctaTitle}</h2>
        <p>{copy.ctaLead}</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/contacto">
            {copy.cta} <ArrowRight size={18} />
          </Link>
          <Link className="secondary-button" to="/productos">
            {copy.ctaSecondary}
          </Link>
        </div>
      </section>
    </div>
  )
}
