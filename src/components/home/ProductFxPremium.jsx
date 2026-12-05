import facerPhoto from '../../assets/facer-ia.jpg'
import './ProductFxPremium.css'

// Demostraciones premium: AllAIs (consola multimodelo), Cash-ito (tablero financiero) y FaceR (verificación facial).
export const FX_TEXT = {
  es: {
    prompt: 'Resume este contrato y detecta cláusulas de riesgo',
    best: 'Mejor respuesta',
    keys: 'Claves protegidas en el servidor',
    models: ['Modelo A', 'Modelo B', 'Modelo C', 'Modelo D'],
    balance: 'Saldo disponible',
    goal: 'Meta del mes',
    ai: 'Clasificado por IA',
    tx: [
      ['Venta en mostrador', '+$1,250', 'Ingresos', 'in'],
      ['Pago a proveedor', '−$3,400', 'Compras', 'out'],
      ['Renta del local', '−$8,000', 'Gastos fijos', 'out'],
      ['Cobro con tarjeta', '+$2,180', 'Ingresos', 'in'],
    ],
    verifying: 'Verificando identidad',
    verified: 'Identidad verificada',
    checks: ['Documento', 'Rostro', 'QR seguro'],
  },
  en: {
    prompt: 'Summarize this contract and flag risky clauses',
    best: 'Best answer',
    keys: 'Keys protected server-side',
    models: ['Model A', 'Model B', 'Model C', 'Model D'],
    balance: 'Available balance',
    goal: 'Monthly goal',
    ai: 'Classified by AI',
    tx: [
      ['Counter sale', '+$1,250', 'Income', 'in'],
      ['Supplier payment', '−$3,400', 'Purchases', 'out'],
      ['Store rent', '−$8,000', 'Fixed costs', 'out'],
      ['Card payment', '+$2,180', 'Income', 'in'],
    ],
    verifying: 'Verifying identity',
    verified: 'Identity verified',
    checks: ['Document', 'Face', 'Secure QR'],
  },
}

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
