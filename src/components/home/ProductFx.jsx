import './ProductFx.css'

// Visual animado propio de cada producto. Cada uno sube un escalón de espectacularidad.
// Las animaciones solo corren en la ficha que está de frente (clase .is-front en el contenedor).

function AllAIsFx() {
  const nodes = [
    [20, 22],
    [20, 98],
    [180, 22],
    [180, 98],
  ]
  return (
    <svg viewBox="0 0 200 120" className="fx fx-allais">
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2="100" y2="60" className="fx-link" style={{ animationDelay: `${i * 0.25}s` }} />
          <circle cx={x} cy={y} r="9" className="fx-node" style={{ animationDelay: `${i * 0.25}s` }} />
        </g>
      ))}
      <circle cx="100" cy="60" r="18" className="fx-hub" />
      <circle cx="100" cy="60" r="18" className="fx-hub-ring" />
      <text x="100" y="64" textAnchor="middle" className="fx-hub-text">AI</text>
    </svg>
  )
}

function CashitoFx() {
  const bars = [34, 52, 44, 70, 62, 88]
  return (
    <svg viewBox="0 0 200 120" className="fx fx-cash">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={18 + i * 29}
          y={110 - h}
          width="18"
          height={h}
          rx="4"
          className="fx-bar"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
      <polyline points="27,80 56,62 85,70 114,44 143,52 172,26" className="fx-trend" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={60 + i * 50} cy="16" r="7" className="fx-coin" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
    </svg>
  )
}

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

function FaceRFx() {
  return (
    <div className="fx fx-face">
      <svg viewBox="0 0 120 120">
        <ellipse cx="60" cy="58" rx="30" ry="38" className="fx-face-outline" />
        {[...Array(6)].map((_, i) => (
          <ellipse key={`h${i}`} cx="60" cy="58" rx={30 - i * 5} ry="38" className="fx-mesh" />
        ))}
        {[...Array(6)].map((_, i) => (
          <line key={`v${i}`} x1="30" x2="90" y1={28 + i * 12} y2={28 + i * 12} className="fx-mesh" />
        ))}
        {[
          [48, 50],
          [72, 50],
          [60, 64],
          [50, 80],
          [70, 80],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.6" className="fx-landmark" style={{ animationDelay: `${0.6 + i * 0.15}s` }} />
        ))}
        <path d="M14 22 V10 H26 M94 10 H106 V22 M106 98 V110 H94 M26 110 H14 V98" className="fx-frame" />
      </svg>
      <span className="fx-laser" />
      <span className="fx-verified">✓ ID</span>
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

export default function ProductFx({ name }) {
  const Fx = FX[name]
  return Fx ? (
    <span className="fx-wrap" aria-hidden="true">
      <Fx />
    </span>
  ) : null
}
