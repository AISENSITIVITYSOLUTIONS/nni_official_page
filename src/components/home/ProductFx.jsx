import { AllAIsFx, CashitoFx, FaceRFx } from './ProductFxPremium'
import { FX_TEXT } from './fxText'
import './ProductFx.css'

// Visual animado propio de cada producto. Cada uno sube un escalón de espectacularidad.
// Las animaciones solo corren en la ficha que está de frente (clase .is-front en el contenedor).

function EasyMeetFx() {
  return (
    <svg viewBox="0 0 200 120" className="fx fx-meet">
      {Array.from({ length: 15 }, (_, i) => {
        const x = 18 + (i % 5) * 34
        const y = 14 + Math.floor(i / 5) * 34
        return (
          <g key={i} style={{ animationDelay: `${i * 0.11}s` }} className="fx-day">
            <rect x={x} y={y} width="28" height="28" rx="6" />
            <path d={`M${x + 8} ${y + 14} l5 5 l9 -10`} />
          </g>
        )
      })}
    </svg>
  )
}

function InQilinosFx() {
  return (
    <div className="fx fx-inq">
      <div className="fx-tower">
        {Array.from({ length: 5 }, (_, f) => (
          <div key={f} className="fx-floor" style={{ '--f': f }}>
            {Array.from({ length: 4 }, (_, w) => (
              <i key={w} style={{ animationDelay: `${(f * 4 + w) * 0.09}s` }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function DelitosFx() {
  const pts = [
    [38, 40],
    [62, 70],
    [92, 52],
    [120, 82],
    [140, 38],
    [164, 66],
    [80, 92],
  ]
  return (
    <div className="fx fx-radar">
      <svg viewBox="0 0 200 120">
        {[20, 40, 60].map((r) => (
          <circle key={r} cx="100" cy="60" r={r} className="fx-radar-ring" />
        ))}
        <line x1="40" y1="60" x2="160" y2="60" className="fx-radar-ring" />
        <line x1="100" y1="0" x2="100" y2="120" className="fx-radar-ring" />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="14" className="fx-heat" style={{ animationDelay: `${i * 0.35}s` }} />
            <circle cx={x} cy={y} r="3" className="fx-dot" />
          </g>
        ))}
      </svg>
      <span className="fx-sweep" />
    </div>
  )
}

const FX = {
  AllAIs: AllAIsFx,
  'Cash-ito': CashitoFx,
  EasyMeet: EasyMeetFx,
  InQilinos: InQilinosFx,
  FaceR: FaceRFx,
  'Delitos-SESNSP': DelitosFx,
}

export default function ProductFx({ name, lang = 'es' }) {
  const Fx = FX[name]
  return Fx ? (
    <span className={`fx-wrap fx-wrap-${name.toLowerCase().replace(/[^a-z]/g, '')}`} aria-hidden="true">
      <Fx t={FX_TEXT[lang] ?? FX_TEXT.es} />
    </span>
  ) : null
}
