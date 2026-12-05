import { AllAIsFx, CashitoFx, DelitosFx, EasyMeetFx, FaceRFx, InQilinosFx } from './ProductFxPremium'
import { FX_TEXT } from './fxText'
import './ProductFx.css'

// Visual animado propio de cada producto. Cada uno sube un escalón de espectacularidad.
// Las animaciones solo corren en la ficha que está de frente (clase .is-front en el contenedor).

const FX = {
  AllAIs: AllAIsFx,
  'Cash-ito': CashitoFx,
  EasyMeet: EasyMeetFx,
  InQilinos: InQilinosFx,
  FaceR: FaceRFx,
  'Dashboard Delitos': DelitosFx,
}

export default function ProductFx({ name, lang = 'es' }) {
  const Fx = FX[name]
  return Fx ? (
    <span className={`fx-wrap fx-wrap-${name.toLowerCase().replace(/[^a-z]/g, '')}`} aria-hidden="true">
      <Fx t={FX_TEXT[lang] ?? FX_TEXT.es} />
    </span>
  ) : null
}
