import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { asset, useEstado } from '../hooks'
import { marcar } from './Nav'
import { useLang } from '../i18n'

// depth: quanto cada peça reage ao rato. out: para onde voa com o scroll.
const TOOLS = [
  { n: 'pincel', img: 'pincel-hero', depth: 14, out: { x: 40, y: -55, r: 35 }, from: { x: 200, y: -200, r: 60 } },
  { n: 'tesoura', depth: 30, out: { x: -55, y: -30, r: -70 }, from: { x: -300, y: -120, r: -90 } },
  { n: 'maquina', depth: 46, out: { x: 0, y: -28, r: 10 }, from: { x: 0, y: 340, r: -18 } },
  { n: 'navalha', depth: 64, out: { x: 45, y: 10, r: 30 }, from: { x: 320, y: 160, r: 50 } },
]

function Tool({ t, mx, my, pronto }) {
  const reduz = useReducedMotion()
  const x = useTransform(mx, (v) => v * t.depth)
  const y = useTransform(my, (v) => v * t.depth)
  const fora = { opacity: 0, x: t.from.x, y: t.from.y, rotate: t.from.r }
  return (
    <div className={`tool t-${t.n}`} data-tool={t.n}>
      <motion.div style={{ x, y }}>
        <motion.div initial={reduz ? false : fora} animate={pronto ? { opacity: 1, x: 0, y: 0, rotate: 0 } : fora} transition={{ type: 'spring', stiffness: 45, damping: 13, delay: 0.1 + t.depth / 250 }}>
          <img className="float" src={asset(t.img || t.n)} alt="" draggable="false" />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Hero({ pronto }) {
  const root = useRef(null)
  const grad = useRef(null)
  const { t } = useLang()
  const estado = useEstado()
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const mx = useSpring(rx, { stiffness: 60, damping: 18 }), my = useSpring(ry, { stiffness: 60, damping: 18 })

  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = root.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    rx.set(px); ry.set((e.clientY - r.top) / r.height - 0.5)
    grad.current?.setAttribute('gradientTransform', `translate(${px * 500} 0)`)
  }

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => root.current?.classList.toggle('off', !e.isIntersecting))
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } })
      TOOLS.forEach((t) => tl.to(`[data-tool="${t.n}"]`, { xPercent: t.out.x, yPercent: t.out.y, rotation: t.out.r, ease: 'none' }, 0))
      tl.to('.wordmark', { yPercent: 70, opacity: 0.15, ease: 'none' }, 0)
    })
  }, { scope: root })

  return (
    <section id="topo" className="hero" ref={root} onPointerMove={move}>
      <div className="stage" aria-hidden="true">
        <svg className="wordmark" viewBox="0 0 1000 190">
          <defs>
            <linearGradient id="chrome" x1="0" y1="0" x2="1000" y2="190" gradientUnits="userSpaceOnUse" spreadMethod="reflect" ref={grad}>
              <stop offset="0" stopColor="#f5f7fa" /><stop offset=".16" stopColor="#8d96a3" /><stop offset=".28" stopColor="#2b2f36" />
              <stop offset=".4" stopColor="#dfe5ee" /><stop offset=".52" stopColor="#ffffff" /><stop offset=".66" stopColor="#59616d" />
              <stop offset=".82" stopColor="#c3cad5" /><stop offset="1" stopColor="#3a404a" />
            </linearGradient>
          </defs>
          <text x="0" y="163" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#chrome)">ARCHIVS</text>
        </svg>
        {TOOLS.map((t) => <Tool key={t.n} t={t} mx={mx} my={my} pronto={pronto} />)}
      </div>
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={pronto ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 0.7 }}>
          <h1><span className="sr">Archivs. </span>{t.heroH1}</h1>
          <div className="actions">
            <a className="btn" {...marcar}>{t.marcarApp}</a>
            <a className="btn ghost" href="#servicos">{t.verPrecos}</a>
          </div>
          <p className={`status ${estado.aberto ? 'open' : ''}`}><i />{estado.texto}</p>
        </motion.div>
      </div>
    </section>
  )
}
