import facerPhoto from '../../assets/facer-ia.jpg'
import './ProductFxPremium.css'

// Demostraciones premium: AllAIs (consola multimodelo), Cash-ito (tablero financiero) y FaceR (verificación facial).
const DOTS = ['#8fb0ff', '#4ade80', '#f0b45a', '#c4b5fd']
const SCORES = [68, 74, 94, 61]

export function AllAIsFx({ t }) {
  return (
    <div className="fx fx-ai">
      <div className="ai-prompt">
        <span className="ai-prompt-dot" />
        <span className="ai-type-wrap">
          <span className="ai-type">{t.prompt}</span>
        </span>
        <span className="ai-send">↵</span>
      </div>
      <div className="ai-cols">
        {t.models.map((m, i) => (
          <div key={m} className={i === 2 ? 'ai-col is-best' : 'ai-col'} style={{ '--i': i }}>
            <span className="ai-col-head">
              <i style={{ background: DOTS[i] }} /> {m}
            </span>
            {[92, 78, 86, 64, 72].map((w, k) => (
              <span key={k} className="ai-line" style={{ '--w': `${w - i * 4}%`, '--k': k }} />
            ))}
            <span className="ai-score">
              <b style={{ '--s': `${SCORES[i]}%` }} />
            </span>
            {i === 2 && <span className="ai-best">★ {t.best}</span>}
          </div>
        ))}
      </div>
      <div className="ai-foot">● {t.keys}</div>
    </div>
  )
}

const CURVE = 'M0 90 C30 82 45 70 70 74 S110 50 140 56 S190 30 215 38 S265 14 300 10'

export function CashitoFx({ t }) {
  return (
    <div className="fx fx-cashito">
      <div className="cx-left">
        <span className="cx-label">{t.balance}</span>
        <strong className="cx-balance">
          $<span className="cx-num" />
          <small>MXN</small>
        </strong>
        <svg viewBox="0 0 300 110" className="cx-chart" preserveAspectRatio="none">
          <defs>
            <linearGradient id="cxg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3d6bff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#3d6bff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${CURVE} V110 H0 Z`} className="cx-area" />
          <path d={CURVE} className="cx-line" pathLength="100" />
          <circle r="5" className="cx-dot">
            <animateMotion dur="3.6s" repeatCount="indefinite" path={CURVE} />
          </circle>
        </svg>
        <div className="cx-goal">
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15" className="cx-ring-bg" />
            <circle cx="18" cy="18" r="15" className="cx-ring" pathLength="100" />
          </svg>
          <span>{t.goal}</span>
        </div>
      </div>
      <div className="cx-tx">
        {t.tx.map(([name, amount, cat, kind], i) => (
          <div key={name} className={`cx-row cx-${kind}`} style={{ '--i': i }}>
            <span className="cx-ico">{kind === 'in' ? '↗' : '↘'}</span>
            <span className="cx-name">
              {name}
              <em>
                {cat} · <b>{t.ai}</b>
              </em>
            </span>
            <span className="cx-amt">{amount}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const LANDMARKS = [
  [36, 52], [64, 52], [50, 70], [40, 86], [60, 86], [50, 104], [24, 50], [76, 50], [30, 80], [70, 80],
]

export function FaceRFx({ t }) {
  return (
    <div className="fx fx-facer">
      <img src={facerPhoto} alt="" className="fr-photo" loading="lazy" decoding="async" />
      <span className="fr-vignette" />
      <div className="fr-target">
        <span className="fr-corner c1" />
        <span className="fr-corner c2" />
        <span className="fr-corner c3" />
        <span className="fr-corner c4" />
        <svg viewBox="0 0 100 120" className="fr-mesh">
          <polyline points="30,46 42,40 50,44 58,40 70,46" />
          <polyline points="36,52 44,50 50,54 56,50 64,52" />
          <polyline points="50,54 48,68 52,74" />
          <polyline points="38,84 50,88 62,84" />
          <polyline points="24,50 30,80 50,104 70,80 76,50" />
          {LANDMARKS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.6" style={{ '--i': i }} />
          ))}
        </svg>
        <span className="fr-laser" />
      </div>
      <div className="fr-panel">
        <span className="fr-status">
          <i />
          <b className="fr-s1">{t.verifying}</b>
          <b className="fr-s2">✓ {t.verified}</b>
        </span>
        <span className="fr-bar">
          <i />
        </span>
        {t.checks.map((c, i) => (
          <span key={c} className="fr-check" style={{ '--i': i }}>
            ✓ {c}
          </span>
        ))}
      </div>
    </div>
  )
}

export function InQilinosFx({ t }) {
  return (
    <div className="fx fx-inq2">
      <div className="iq-head">
        <span>{t.collected}</span>
        <span className="iq-bar">
          <i />
        </span>
        <b className="iq-pct" />
      </div>
      <div className="iq-list">
        {t.units.map(([unit, kind], i) => (
          <div key={unit} className="iq-row" style={{ '--i': i }}>
            <span className="iq-unit">
              <i>{unit.split(' ')[1]}</i>
              <span>
                {unit}
                <em>{kind}</em>
              </span>
            </span>
            <span className="iq-status">
              <b className="iq-s0">{t.pending}</b>
              <b className="iq-s1">{t.reminded}</b>
              <b className="iq-s2">✓ {t.paid}</b>
            </span>
          </div>
        ))}
      </div>
      <div className="iq-ticket">
        <span className="iq-ticket-name">⚑ {t.ticket}</span>
        <span className="iq-steps">
          {t.ticketSteps.map((step, i) => (
            <span key={step} className="iq-step" style={{ '--i': i }}>
              <i />
              {step}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

const HEX_ROWS = 5
const HEX_COLS = 8
const HEAT = [
  0, 1, 1, 2, 1, 0, 0, 1,
  1, 2, 3, 2, 1, 1, 0, 0,
  0, 2, 3, 4, 3, 2, 1, 0,
  1, 1, 2, 3, 2, 1, 1, 0,
  0, 0, 1, 1, 2, 1, 0, 0,
]

export function DelitosFx({ t }) {
  return (
    <div className="fx fx-sesnsp">
      <div className="ss-map">
        <span className="ss-title">{t.hexTitle}</span>
        <div className="ss-hexes">
          {Array.from({ length: HEX_ROWS }, (_, r) => (
            <div key={r} className="ss-hex-row" style={{ '--r': r }}>
              {Array.from({ length: HEX_COLS }, (_, c) => {
                const level = HEAT[r * HEX_COLS + c]
                return <i key={c} className={`ss-hex h${level}`} style={{ '--d': `${(r + c) * 0.08}s` }} />
              })}
            </div>
          ))}
        </div>
        <span className="ss-scan" />
      </div>
      <div className="ss-side">
        <div className="ss-trend">
          <span className="ss-title">{t.trend}</span>
          <svg viewBox="0 0 160 60" preserveAspectRatio="none">
            <polyline points="0,46 20,44 40,47 60,40 80,42 100,38 120,36 140,14 160,20" className="ss-line" pathLength="100" />
            <circle cx="140" cy="14" r="4" className="ss-peak" />
          </svg>
          <span className="ss-alert">▲ {t.alert}</span>
        </div>
        <div className="ss-cats">
          {t.cats.map(([name, v], i) => (
            <span key={name} className="ss-cat" style={{ '--v': `${v}%`, '--i': i }}>
              <em>{name}</em>
              <b />
            </span>
          ))}
        </div>
        <span className="ss-sample">{t.sample}</span>
      </div>
    </div>
  )
}

const SEATS = 20
const FILLED = 18

export function EasyMeetFx({ t }) {
  const e = t.em
  return (
    <div className="fx fx-meet3">
      <div className="mt-card">
        <div className="mt-cover">
          <span className="mt-glow" />
          <span className="mt-glass mt-glass-a" />
          <span className="mt-glass mt-glass-b" />
          <span className="mt-trend">
            <i /> {e.trending}
          </span>
          <span className="mt-price">
            {e.price} <small>MXN · {e.perSeat}</small>
          </span>
        </div>
        <div className="mt-body">
          <strong className="mt-title">{e.title}</strong>
          <span className="mt-meta">{e.meta}</span>
          <div className="mt-tags">
            {e.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="mt-seats">
            <div className="mt-dots">
              {Array.from({ length: SEATS }, (_, i) => (
                <i key={i} className={i < FILLED ? 'is-on' : ''} style={{ '--i': i }} />
              ))}
            </div>
            <span className="mt-count">
              <b className="mt-num" />/{SEATS} {e.seats}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-panel">
        <span className="mt-label">{e.panel}</span>
        <div className="mt-income">
          <span>{e.income}</span>
          <strong>
            $<b className="mt-money" />
            <small>MXN</small>
          </strong>
          <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="mt-spark">
            <path d="M0 36 L30 33 L60 30 L90 24 L120 19 L150 12 L180 7 L200 4" pathLength="100" />
          </svg>
        </div>
        <span className="mt-label mt-label-ai">✦ {e.requests}</span>
        {e.people.map(([name, why, match], i) => (
          <div key={name} className="mt-req" style={{ '--i': i }}>
            <span className="mt-avatar">{name[0]}</span>
            <span className="mt-who">
              {name}
              <em>{why}</em>
            </span>
            <span className="mt-match">{match}</span>
            <span className="mt-status">
              <span className="mt-s1">{e.pending}</span>
              <span className="mt-s2">✓ {e.confirmed}</span>
            </span>
          </div>
        ))}
        <span className="mt-tip">{e.tip}</span>
        <span className="mt-sample">{e.sample}</span>
      </div>
    </div>
  )
}
