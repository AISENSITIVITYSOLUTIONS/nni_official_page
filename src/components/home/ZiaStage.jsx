import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Clock3, MessageCircle, ShieldCheck, UserRound } from 'lucide-react'
import './ZiaStage.css'

// Escena 3D de ZIA: el teléfono flota, se inclina con el cursor y los mensajes salen en capas de profundidad.
export default function ZiaStage({ chat, chips }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-20, 20]), { stiffness: 120, damping: 18 })
  const shine = useTransform(mx, [-0.5, 0.5], ['20%', '80%'])

  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const chipIcons = [Clock3, UserRound, ShieldCheck]

  return (
    <div className="zia-stage" onMouseMove={onMove} onMouseLeave={onLeave} aria-hidden="true">
      <div className="zia-stage-rings">
        <span className="zr zr-a" />
        <span className="zr zr-b" />
        <span className="zr zr-c" />
      </div>

      <motion.div className="zia-3d" style={reduce ? undefined : { rotateX: rx, rotateY: ry }}>
        <div className="zia-3d-float">
          <div className="zia-device">
            <motion.span className="zia-device-shine" style={{ '--sx': shine }} />
            <div className="zia-phone-top">
              <span className="demo-avatar">Z</span>
              <div>
                <strong>ZIA</strong>
                <small>WhatsApp Business</small>
              </div>
              <MessageCircle size={18} />
            </div>
            <div className="zia-device-body">
              {chat.map(([side, text], i) => (
                <motion.p
                  key={text}
                  className={`bubble bubble-${side} zia-layer`}
                  style={{ '--depth': `${30 + i * 18}px` }}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: 0.4 + i * 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {text}
                </motion.p>
              ))}
              <span className="zia-typing zia-layer" style={{ '--depth': '20px' }}>
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
          <span className="zia-device-edge" />
          <span className="zia-device-shadow" />
        </div>

        {chips.map((text, i) => {
          const Icon = chipIcons[i % chipIcons.length]
          return (
            <motion.span
              key={text}
              className={`zia-chip zia-chip-${i}`}
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 1.2 + i * 0.5, type: 'spring', stiffness: 160, damping: 14 }}
            >
              <Icon size={15} /> {text}
            </motion.span>
          )
        })}
      </motion.div>
    </div>
  )
}
