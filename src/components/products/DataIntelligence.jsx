import { useEffect, useRef, useState } from 'react'
import { BarChart3, ExternalLink, Maximize2, Play, ShieldAlert } from 'lucide-react'
import { initFp3d } from '../../utils/fp3d'
import './DataIntelligence.css'

// Antes era la sección «Panel» (/dashboard). Ahora vive en /productos#datos.
const POWER_BI_URL =
  'https://app.powerbi.com/view?r=eyJrIjoiYWM5NWNmM2MtYTdhMC00NzY4LTgzZmItMDhmODhiMDhjOGYxIiwidCI6ImE0ZTBlZWY4LTFkMGYtNDE0NS1iNWVjLWEzYTkwM2ZkNjVmZSIsImMiOjR9'
const DELITOS_URL = 'https://delitos-sesnsp.nni.ai/'

const COPY = {
  es: {
    eyebrow: 'Inteligencia de datos',
    title: 'De la base dispersa al tablero que decide.',
    lead: 'Los tableros de NNI convierten bases públicas o institucionales en evidencia visual: comparan periodos, revelan concentraciones territoriales y comunican hallazgos con claridad ejecutiva.',
    tabs: ['Violencia familiar', 'Dashboard Delitos'],
    bi: {
      tag: 'Power BI · tablero público',
      name: 'Indicadores de violencia familiar',
      period: 'Enero–agosto 2023 · 32 entidades',
      kpis: [['1,806,251', 'casos acumulados'], ['1,545', 'tasa nacional por 100 mil hab.']],
      text: 'Mapa por entidad, tasas por cada 100 mil habitantes y evolución mensual, en un tablero interactivo que se consulta sin instalar nada.',
      play: 'Explorar el tablero en vivo',
      full: 'Pantalla completa',
      loading: 'Cargando tablero…',
    },
    delitos: {
      tag: 'React · ECharts · deck.gl',
      name: 'Dashboard Delitos',
      period: 'Incidencia del fuero común · SESNSP desde 2015',
      kpis: [['2015 →', 'serie mensual oficial'], ['32', 'entidades y municipios']],
      text: 'Observatorio de incidencia delictiva con tendencias, rankings, comparaciones territoriales y mapas 3D, actualizado con cada corte oficial.',
      play: 'Abrir el observatorio',
    },
    uses: 'Se adapta a',
    useList: ['Seguridad pública', 'Ventas', 'Inventario', 'Evaluación institucional', 'Indicadores sociales', 'Monitoreo territorial', 'Seguimiento de programas'],
    cta: 'Quiero un tablero para mi organización',
    live: 'En vivo',
  },
  en: {
    eyebrow: 'Data intelligence',
    title: 'From scattered data to dashboards that decide.',
    lead: 'NNI dashboards turn public or institutional databases into visual evidence: they compare periods, reveal territorial concentrations and communicate findings with executive clarity.',
    tabs: ['Family violence', 'Crime Dashboard'],
    bi: {
      tag: 'Power BI · public dashboard',
      name: 'Family violence indicators',
      period: 'January–August 2023 · 32 states',
      kpis: [['1,806,251', 'cumulative cases'], ['1,545', 'national rate per 100k people']],
      text: 'State map, rates per 100,000 people and monthly trend, in an interactive dashboard that opens with nothing to install.',
      play: 'Explore the live dashboard',
      full: 'Full screen',
      loading: 'Loading dashboard…',
    },
    delitos: {
      tag: 'React · ECharts · deck.gl',
      name: 'Crime Dashboard',
      period: 'Common-law crime incidence · SESNSP since 2015',
      kpis: [['2015 →', 'official monthly series'], ['32', 'states and municipalities']],
      text: 'A crime-incidence observatory with trends, rankings, territorial comparisons and 3D maps, updated with every official release.',
      play: 'Open the observatory',
    },
    uses: 'Adapts to',
    useList: ['Public security', 'Sales', 'Inventory', 'Institutional evaluation', 'Social indicators', 'Territorial monitoring', 'Program tracking'],
    cta: 'I want a dashboard for my organization',
    live: 'Live',
  },
}

// Mosaico decorativo (no son datos): intensidades para el mapa de calor de la portada.
const HEAT = [1, 2, 1, 3, 2, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 2, 3, 5, 4, 3, 2, 1, 1, 2, 4, 3, 2, 1, 2, 3, 2, 1, 1, 2, 3]
const BARS = [62, 70, 84, 78, 92, 88, 96, 90]

export default function DataIntelligence({ language }) {
  const t = COPY[language]
  const [tab, setTab] = useState(0)
  const [live, setLive] = useState(false)
  const [ready, setReady] = useState(false)
  const frameRef = useRef(null)

  useEffect(() => initFp3d(frameRef.current, { maxTilt: 5, glareMax: 0.3 }).destroy, [])
  const elegir = (i) => { setTab(i); setLive(false); setReady(false) }

  const item = tab === 0 ? t.bi : t.delitos

  return (
    <section className="di" id="datos" aria-labelledby="di-title">
      <div className="di-head">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id="di-title">{t.title}</h2>
        <p className="di-lead">{t.lead}</p>
      </div>

      <div className="di-tabs" role="tablist" aria-label={t.eyebrow}>
        {t.tabs.map((name, i) => (
          <button key={name} type="button" role="tab" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => elegir(i)}>
            {i === 0 ? <BarChart3 size={15} /> : <ShieldAlert size={15} />} {name}
          </button>
        ))}
      </div>

      <div className="di-stage">
        <div className="di-frame fp3d" ref={frameRef}>
          <div className="fp3d-glare" aria-hidden="true" />
          <div className="di-bar">
            <i /><i /><i />
            <span>{tab === 0 ? 'app.powerbi.com' : 'delitos-sesnsp.nni.ai'}</span>
            {live && <em className="di-live">● {t.live}</em>}
          </div>
          <div className="di-screen">
            {tab === 0 && live ? (
              <>
                {!ready && <div className="di-loading">{t.bi.loading}</div>}
                <iframe title={t.bi.name} src={POWER_BI_URL} allowFullScreen loading="lazy" onLoad={() => setReady(true)} />
              </>
            ) : (
              <div className={`di-poster ${tab === 0 ? 'is-bi' : 'is-sesnsp'}`} aria-hidden="true">
                <div className="di-map">
                  {HEAT.map((h, i) => <b key={i} className={`h${h}`} style={{ '--d': `${(i % 6) * 0.12 + Math.floor(i / 6) * 0.08}s` }} />)}
                  <span className="di-scan" />
                </div>
                <div className="di-chart">
                  {tab === 0
                    ? BARS.map((v, i) => <span key={i} style={{ '--v': `${v}%`, '--i': i }} />)
                    : (
                      <svg viewBox="0 0 200 90" preserveAspectRatio="none">
                        <polyline className="di-line" pathLength="100" points="0,70 22,66 44,68 66,58 88,61 110,52 132,48 154,30 176,36 200,22" />
                        <polyline className="di-line di-line-2" pathLength="100" points="0,80 22,78 44,74 66,76 88,70 110,72 132,66 154,62 176,60 200,54" />
                      </svg>
                    )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="di-info">
          <span className="di-tag">{item.tag}</span>
          <h3>{item.name}</h3>
          <p className="di-period">{item.period}</p>
          <div className="di-kpis">
            {item.kpis.map(([n, l]) => (
              <div key={l}><strong>{n}</strong><span>{l}</span></div>
            ))}
          </div>
          <p>{item.text}</p>
          <div className="di-actions">
            {tab === 0 ? (
              <>
                {!live && <button type="button" className="primary-button" onClick={() => setLive(true)}><Play size={16} /> {t.bi.play}</button>}
                <a className="secondary-button" href={POWER_BI_URL} target="_blank" rel="noreferrer"><Maximize2 size={16} /> {t.bi.full}</a>
              </>
            ) : (
              <a className="primary-button" href={DELITOS_URL} target="_blank" rel="noreferrer">{t.delitos.play} <ExternalLink size={16} /></a>
            )}
          </div>
        </div>
      </div>

      <div className="di-uses">
        <span>{t.uses}</span>
        {t.useList.map((u) => <em key={u}>{u}</em>)}
        <a href="/contacto" className="di-cta">{t.cta} →</a>
      </div>
    </section>
  )
}
