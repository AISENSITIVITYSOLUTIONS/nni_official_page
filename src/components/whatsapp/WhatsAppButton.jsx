import { useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'
import { whatsappUrl } from '../../lib/analytics'
import './WhatsAppButton.css'

// Mensaje prellenado según la página: dice de dónde viene cada conversación.
const MESSAGES = {
  es: {
    '/': 'Hola, vengo de nni.ai y me interesa automatizar procesos de mi empresa con IA.',
    '/productos': 'Hola, vengo de nni.ai/productos y me interesa ZIA, el chatbot con IA para WhatsApp.',
    '/servicios': 'Hola, vengo de nni.ai/servicios y quiero cotizar un proyecto de IA o datos.',
    '/cursos': 'Hola, vengo de nni.ai/cursos y quiero información de la próxima generación.',
    '/portafolio': 'Hola, vengo del portafolio de nni.ai y quiero platicar sobre un proyecto.',
    '/contacto': 'Hola, vengo de nni.ai/contacto y quiero platicar sobre un proyecto.',
    default: 'Hola, vengo de nni.ai y quiero más información.',
    label: 'Escríbenos por WhatsApp',
  },
  en: {
    '/': 'Hi, I found you on nni.ai and I want to automate processes in my company with AI.',
    '/productos': 'Hi, I found you on nni.ai/productos and I am interested in ZIA, the AI chatbot for WhatsApp.',
    '/servicios': 'Hi, I found you on nni.ai/servicios and I want a quote for an AI or data project.',
    '/cursos': 'Hi, I found you on nni.ai/cursos and I want information about the next cohort.',
    '/portafolio': 'Hi, I saw the nni.ai portfolio and want to discuss a project.',
    '/contacto': 'Hi, I found you on nni.ai/contacto and want to discuss a project.',
    default: 'Hi, I found you on nni.ai and would like more information.',
    label: 'Message us on WhatsApp',
  },
}

export default function WhatsAppButton() {
  const { pathname } = useLocation()
  const { language } = useLanguage()
  const m = MESSAGES[language] ?? MESSAGES.es
  if (pathname === '/interes') return null
  const text = m[pathname] ?? m.default
  return (
    <a
      className="wa-float"
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      data-origen={`flotante${pathname}`}
      aria-label={m.label}
      title={m.label}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path fill="currentColor" d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-1.99 0-3.94-.53-5.64-1.54l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.62 10.64-10.62 5.86 0 10.6 4.76 10.6 10.62 0 5.87-4.74 10.62-10.6 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.82.67.76.24 1.46.2 2.01.12.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z"/>
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
