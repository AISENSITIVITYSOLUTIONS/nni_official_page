import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BrainCircuit, Code2, Landmark, Megaphone, Sprout } from 'lucide-react'
import { useLanguage } from '../i18n/language'
import './About.css'

const areas = [
  {
    icon: BrainCircuit,
    es: ['Ciencia de datos e inteligencia artificial', 'Modelos, analítica y automatización con IA aplicada a decisiones reales.'],
    en: ['Data science and artificial intelligence', 'Models, analytics and AI automation applied to real decisions.'],
  },
  {
    icon: Code2,
    es: ['Desarrollo web, apps y automatización', 'Productos digitales completos: del prototipo a la operación diaria.'],
    en: ['Web development, apps and automation', 'Complete digital products: from prototype to daily operation.'],
  },
  {
    icon: Landmark,
    es: ['Investigación social, política pública y seguridad', 'Lectura institucional rigurosa para gobiernos, academia y organizaciones.'],
    en: ['Social research, public policy and security', 'Rigorous institutional insight for governments, academia and organizations.'],
  },
  {
    icon: Megaphone,
    es: ['Comunicación, reputación y visualización', 'Datos que se entienden: tableros, narrativa y escucha social.'],
    en: ['Communication, reputation and visualization', 'Data people understand: dashboards, narrative and social listening.'],
  },
  {
    icon: Sprout,
    es: ['Innovación, sostenibilidad y formación aplicada', 'Capacidades que se quedan en los equipos: talleres, cursos y acompañamiento.'],
    en: ['Innovation, sustainability and applied training', 'Capabilities that stay with teams: workshops, courses and support.'],
  },
]

const teamMembers = [
  ['Felipe de Alba', { es: 'Ciencia de datos, IA, social listening y análisis institucional', en: 'Data science, AI, social listening and institutional analysis' }, '/images/team/felipe-de-alba.webp', { es: 'Dirección', en: 'Lead' }],
  ['Aeelen Miranda', { es: 'Python, inteligencia artificial y Big Data', en: 'Python, artificial intelligence and Big Data' }, '/images/team/aeelen-miranda.webp'],
  ['Winik Ivanovich Morales', { es: 'Python, ciencia de datos e inteligencia artificial', en: 'Python, data science and artificial intelligence' }, '/images/team/winik-ivanovich-morales.webp'],
  ['Josefina Pérez Espino', { es: 'Movilidades, cooperación internacional y seguridad', en: 'Mobilities, international cooperation and security' }, '/images/team/josefina-perez-espino.webp'],
  ['Diana Varela', { es: 'Innovación empresarial e intraemprendimiento', en: 'Business innovation and intrapreneurship' }, '/images/team/diana-varela-londono.webp'],
  ['Bryan Guzmán Álvarez', { es: 'Desarrollo full-stack y sistemas escalables', en: 'Full-stack development and scalable systems' }, '/images/team/bryan-guzman-alvarez.webp'],
  ['Raymundo Rodríguez Rosas', { es: 'Back-end, software a la medida y bases de datos', en: 'Back-end, custom software and databases' }, '/images/team/raymundo-rodriguez-rosas.webp'],
  ['Itzel de Alba', { es: 'Contenido multimedia, difusión y comunidad', en: 'Multimedia content, outreach and community' }, '/images/team/itzel-de-alba.webp'],
  ['Emilio Noriega', { es: 'Robótica, STEAM e innovación tecnológica', en: 'Robotics, STEAM and technological innovation' }],
  ['Enrique Durazo', { es: 'Ciencia de datos, Python y visualización creativa', en: 'Data science, Python and creative visualization' }],
  ['Juan Alberto González', { es: 'Mapeo urbano y visualización gráfica', en: 'Urban mapping and graphic visualization' }],
  ['David Salazar Hernández', { es: 'Front-end, aplicaciones móviles y UX/UI', en: 'Front-end, mobile applications and UX/UI' }],
  ['Luis Felipe Marín', { es: 'IA, robótica e interacción humano-robot', en: 'AI, robotics and human-robot interaction' }],
]

const coreTeam = teamMembers.filter(([, , photo]) => Boolean(photo))
const network = teamMembers.filter(([, , photo]) => !photo)

const initials = (name) =>
  name
    .split(' ')
    .filter((part) => part.length > 2)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

const aboutCopy = {
  es: {
    eyebrow: 'Nosotros',
    title: ['Un equipo multidisciplinario para ', 'proyectos de IA con impacto', '.'],
    lead:
      'NNI integra perfiles técnicos, académicos, creativos e institucionales para diseñar soluciones donde la inteligencia artificial se conecta con problemas reales: seguridad, gobierno, educación, comercio, investigación, reputación digital y operación cotidiana.',
    stats: [
      [String(teamMembers.length), 'especialistas'],
      [String(areas.length), 'áreas de práctica'],
      ['2', 'idiomas de trabajo'],
    ],
    introEyebrow: 'Capacidad institucional',
    introTitle: 'Talento técnico con lectura social, pública y estratégica.',
    intro:
      'Nuestra diferencia está en combinar desarrollo de software, ciencia de datos, análisis social, visualización, comunicación y experiencia pública. Esto nos permite construir productos que no solo funcionan: explican, ordenan y ayudan a decidir.',
    areasEyebrow: 'Áreas de práctica',
    teamEyebrow: 'Equipo',
    teamTitle: 'Las personas detrás de cada proyecto.',
    teamAria: 'Equipo de Neural Network Initiative',
    portrait: 'Retrato de',
    networkEyebrow: 'Red de especialistas',
    networkTitle: 'Perfiles que se suman según el reto.',
    ctaEyebrow: 'Trabajo conjunto',
    ctaTitle: 'Armamos equipos alrededor del problema, no alrededor de una plantilla.',
    cta: 'Conversar con NNI',
  },
  en: {
    eyebrow: 'About',
    title: ['A multidisciplinary team for ', 'high-impact AI projects', '.'],
    lead:
      'NNI brings together technical, academic, creative and institutional profiles to design solutions where artificial intelligence connects with real problems: security, government, education, commerce, research, digital reputation and daily operations.',
    stats: [
      [String(teamMembers.length), 'specialists'],
      [String(areas.length), 'practice areas'],
      ['2', 'working languages'],
    ],
    introEyebrow: 'Institutional capacity',
    introTitle: 'Technical talent with social, public and strategic judgment.',
    intro:
      'Our difference lies in combining software development, data science, social analysis, visualization, communication and public-sector experience. This allows us to build products that do more than work: they explain, organize and help people decide.',
    areasEyebrow: 'Practice areas',
    teamEyebrow: 'Team',
    teamTitle: 'The people behind every project.',
    teamAria: 'Neural Network Initiative team',
    portrait: 'Portrait of',
    networkEyebrow: 'Specialist network',
    networkTitle: 'Profiles that join depending on the challenge.',
    ctaEyebrow: 'Collaborative work',
    ctaTitle: 'We build teams around the problem, not around a template.',
    cta: 'Talk to NNI',
  },
}

function spotlight(event) {
  const el = event.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - r.left}px`)
  el.style.setProperty('--my', `${event.clientY - r.top}px`)
}

export default function About() {
  const { language } = useLanguage()
  const copy = aboutCopy[language]
  const reduce = useReducedMotion()
  const reveal = (i = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.7, delay: Math.min(i, 8) * 0.06, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section className="page about-page">
      <header className="about-hero">
        <div className="about-hero-glow" aria-hidden="true" />
        <motion.p className="eyebrow" {...reveal()}>
          {copy.eyebrow}
        </motion.p>
        <motion.h1 {...reveal(1)}>
          {copy.title[0]}
          <span className="about-accent">{copy.title[1]}</span>
          {copy.title[2]}
        </motion.h1>
        <motion.p className="about-lead" {...reveal(2)}>
          {copy.lead}
        </motion.p>
        <motion.dl className="about-stats" {...reveal(3)}>
          {copy.stats.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </motion.dl>
      </header>

      <motion.section className="about-intro" {...reveal()}>
        <div>
          <p className="eyebrow">{copy.introEyebrow}</p>
          <h2>{copy.introTitle}</h2>
        </div>
        <p>{copy.intro}</p>
      </motion.section>

      <section className="about-areas" aria-label={copy.areasEyebrow}>
        <motion.p className="eyebrow" {...reveal()}>
          {copy.areasEyebrow}
        </motion.p>
        <div className="about-areas-grid">
          {areas.map((area, i) => {
            const Icon = area.icon
            const [title, text] = area[language]
            return (
              <motion.article className="about-area spot" key={title} onMouseMove={spotlight} {...reveal(i)}>
                <span className="about-area-index">{String(i + 1).padStart(2, '0')}</span>
                <Icon className="about-area-icon" size={22} strokeWidth={1.6} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="about-team" aria-label={copy.teamAria}>
        <motion.div className="about-section-head" {...reveal()}>
          <p className="eyebrow">{copy.teamEyebrow}</p>
          <h2>{copy.teamTitle}</h2>
        </motion.div>

        <div className="team-grid">
          {coreTeam.map(([name, role, photo, badge], i) => (
            <motion.article className="team-card spot" key={name} onMouseMove={spotlight} {...reveal(i)}>
              <div className="team-photo">
                <img
                  className="team-portrait"
                  src={photo}
                  alt={`${copy.portrait} ${name}`}
                  width="800"
                  height="1000"
                  loading={i < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                {badge && <span className="team-badge">{badge[language]}</span>}
              </div>
              <div className="team-info">
                <h3>{name}</h3>
                <p>{role[language]}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div className="about-section-head about-network-head" {...reveal()}>
          <p className="eyebrow">{copy.networkEyebrow}</p>
          <h2>{copy.networkTitle}</h2>
        </motion.div>

        <div className="network-grid">
          {network.map(([name, role], i) => (
            <motion.article className="network-card spot" key={name} onMouseMove={spotlight} {...reveal(i)}>
              <span className="network-monogram" aria-hidden="true">
                {initials(name)}
              </span>
              <div>
                <h3>{name}</h3>
                <p>{role[language]}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <motion.section className="about-cta" {...reveal()}>
        <div>
          <p className="eyebrow">{copy.ctaEyebrow}</p>
          <h2>{copy.ctaTitle}</h2>
        </div>
        <Link className="primary-button" to="/contacto">
          {copy.cta} <ArrowRight size={18} />
        </Link>
      </motion.section>
    </section>
  )
}
