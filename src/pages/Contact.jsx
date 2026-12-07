import { useState } from 'react'
import { useLanguage } from '../i18n/language'
import { INTEREST_ENDPOINT } from '../lib/forms'
import { track, whatsappUrl } from '../lib/analytics'

const contactCopy = {
  es: {
    projectTypes: [
      'Diagnóstico de IA y datos',
      'Dashboard o visualización',
      'Automatización de procesos',
      'Producto digital o app',
      'Seguridad institucional',
      'Capacitación para equipos',
    ],
    eyebrow: 'Contacto',
    title: 'Conversemos sobre el problema que necesita inteligencia aplicada.',
    lead:
      'Escríbenos si buscas ordenar datos, automatizar procesos, construir un producto digital, diseñar un tablero o formar equipos capaces de usar IA con criterio. Respondemos normalmente dentro de uno a dos días hábiles.',
    asideEyebrow: 'Podemos ayudarte con',
    aside:
      'Para acelerar la conversación, incluye contexto, objetivo, datos disponibles, usuarios esperados y fecha tentativa de implementación.',
    formEyebrow: 'Mensaje',
    formTitle: 'Cuéntanos sobre tu proyecto',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    emailPlaceholder: 'correo@empresa.com',
    message: 'Mensaje',
    messagePlaceholder: 'Describe la necesidad, el tipo de datos o proceso y el resultado que buscas.',
    submit: 'Enviar mensaje',
    interest: '¿Qué te interesa?',
    interestOptions: ['ZIA · chatbot con IA para WhatsApp', 'Diagnóstico de IA y datos', 'Dashboard o visualización', 'Automatización de procesos', 'Producto digital o app', 'Seguridad institucional', 'Capacitación para equipos', 'Otro'],
    org: 'Empresa u organización',
    optional: '(opcional)',
    consentA: 'Acepto el ',
    consentLink: 'aviso de privacidad',
    consentB: ' y recibir respuesta de NNI.',
    sending: 'Enviando…',
    doneTitle: 'Recibimos tu mensaje.',
    doneText: 'Te respondemos en uno o dos días hábiles. Si es urgente, escríbenos por WhatsApp.',
    again: 'Enviar otro mensaje',
    error: 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp o a fdealbam@nni.ai.',
    whatsapp: 'Escribir por WhatsApp',
    waText: 'Hola, vengo de nni.ai/contacto y quiero platicar sobre un proyecto.',
  },
  en: {
    projectTypes: [
      'AI and data diagnosis',
      'Dashboard or visualization',
      'Process automation',
      'Digital product or app',
      'Institutional security',
      'Team training',
    ],
    eyebrow: 'Contact',
    title: 'Let’s discuss the problem that needs applied intelligence.',
    lead:
      'Write to us if you need to organize data, automate processes, build a digital product, design a dashboard or train teams to use AI with judgment. We usually respond within one to two business days.',
    asideEyebrow: 'We can help with',
    aside:
      'To accelerate the conversation, include context, objective, available data, expected users and a tentative implementation date.',
    formEyebrow: 'Message',
    formTitle: 'Tell us about your project',
    name: 'Name',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'name@company.com',
    message: 'Message',
    messagePlaceholder: 'Describe the need, the type of data or process and the outcome you are looking for.',
    submit: 'Send message',
    interest: 'What are you interested in?',
    interestOptions: ['ZIA · AI chatbot for WhatsApp', 'AI and data diagnosis', 'Dashboard or visualization', 'Process automation', 'Digital product or app', 'Institutional security', 'Team training', 'Other'],
    org: 'Company or organization',
    optional: '(optional)',
    consentA: 'I accept the ',
    consentLink: 'privacy notice',
    consentB: ' and agree to be contacted by NNI.',
    sending: 'Sending…',
    doneTitle: 'We received your message.',
    doneText: 'We will reply within one or two business days. If it is urgent, message us on WhatsApp.',
    again: 'Send another message',
    error: 'We could not send your message. Please try again, or reach us on WhatsApp or at fdealbam@nni.ai.',
    whatsapp: 'Message us on WhatsApp',
    waText: 'Hi, I found you on nni.ai/contacto and want to discuss a project.',
  },
}

export default function Contact() {
  const { language } = useLanguage()
  const copy = contactCopy[language]
  const [state, setState] = useState('idle') // idle | sending | done | error

  async function onSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const interes = form.get('interes')
    const payload = {
      origen: 'contacto',
      interes,
      nombre: form.get('nombre'),
      correo: form.get('correo'),
      institucion: form.get('institucion'),
      mensaje: form.get('mensaje'),
      acepta: form.get('acepta') === 'on',
      website: form.get('website'),
      pagina: window.location.href,
      idioma: language,
    }
    setState('sending')
    try {
      // text/plain evita la verificación CORS previa que Apps Script no responde
      const res = await fetch(INTEREST_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      const data = await res.json()
      if (!data.ok) throw new Error(data.error)
      setState('done')
      track('generate_lead', { origen: 'contacto', interes })
    } catch {
      setState('error')
    }
  }

  return (
    <section className="page contact-page">
      <div className="page-hero">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.lead}</p>
        <div className="contact-direct">
          <a href={whatsappUrl(copy.waText)} target="_blank" rel="noopener noreferrer" data-origen="contacto-encabezado">{copy.whatsapp}</a>
          <a href="tel:+525537141345">+52 (55) 3714 1345</a>
          <a href="mailto:fdealbam@nni.ai">fdealbam@nni.ai</a>
        </div>
      </div>

      <div className="contact-layout">
        <aside className="contact-aside">
          <p className="eyebrow">{copy.asideEyebrow}</p>
          <div className="tag-list">
            {copy.projectTypes.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <p>{copy.aside}</p>
        </aside>

        {state === 'done' ? (
          <div className="contact-form contact-done" role="status">
            <div className="contact-form-header">
              <p className="eyebrow">{copy.formEyebrow}</p>
              <h2>{copy.doneTitle}</h2>
            </div>
            <p>{copy.doneText}</p>
            <button className="primary-button" type="button" onClick={() => setState('idle')}>{copy.again}</button>
          </div>
        ) : (
          <form className="contact-form" data-form="contacto" onSubmit={onSubmit}>
            <div className="contact-form-header">
              <p className="eyebrow">{copy.formEyebrow}</p>
              <h2>{copy.formTitle}</h2>
            </div>

            <div className="form-row">
              <label>
                <span>{copy.name}</span>
                <input name="nombre" placeholder={copy.namePlaceholder} required type="text" autoComplete="name" maxLength={200} />
              </label>
              <label>
                <span>Email</span>
                <input name="correo" placeholder={copy.emailPlaceholder} required type="email" autoComplete="email" maxLength={200} />
              </label>
            </div>

            <div className="form-row">
              <label>
                <span>{copy.interest}</span>
                <select name="interes" required defaultValue={copy.interestOptions[0]}>
                  {copy.interestOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
              <label>
                <span>{copy.org} <small className="contact-optional">{copy.optional}</small></span>
                <input name="institucion" autoComplete="organization" maxLength={200} />
              </label>
            </div>

            <label>
              <span>{copy.message}</span>
              <textarea name="mensaje" placeholder={copy.messagePlaceholder} required rows="7" maxLength={3000} />
            </label>

            <input className="contact-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className="contact-consent">
              <input required type="checkbox" name="acepta" />
              <small>{copy.consentA}<a href="/privacidad">{copy.consentLink}</a>{copy.consentB}</small>
            </label>

            {state === 'error' && <p className="contact-error" role="alert">{copy.error}</p>}

            <button className="primary-button" type="submit" disabled={state === 'sending'}>
              {state === 'sending' ? copy.sending : copy.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
