import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { RITUAL } from '../data'
import { asset } from '../hooks'
import { useLang } from '../i18n'

// A cadeira fica; cada ferramenta entra em cena à vez, conforme o scroll
export default function Ritual() {
  const { t } = useLang()
  const root = useRef(null)
  const [ativo, setAtivo] = useState(0)
  const indice = useRef(0)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tools = gsap.utils.toArray('.r-tool')
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.3,
          onUpdate: (s) => {
            const i = Math.min(RITUAL.length - 1, Math.floor(s.progress * RITUAL.length))
            if (i !== indice.current) { indice.current = i; setAtivo(i) }
          },
        },
      })
      // estado inicial: só a primeira ferramenta (tesoura) está visível
      gsap.set(tools, { autoAlpha: 0, force3D: true })
      gsap.set(tools[0], { autoAlpha: 1 })
      tools.forEach((el, i) => {
        if (i > 0) tl.fromTo(el, { xPercent: 90, yPercent: 35, rotation: 55, scale: 0.6, autoAlpha: 0 }, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, i - 0.15)
        if (i < tools.length - 1) tl.to(el, { xPercent: -80, yPercent: -40, rotation: -45, scale: 0.7, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, i + 0.72)
      })
      tl.fromTo('.r-chair', { scale: 0.9, xPercent: -4 }, { scale: 1.06, xPercent: 4, duration: RITUAL.length, ease: 'none' }, 0)
      tl.fromTo('.r-ring', { rotation: 0 }, { rotation: 220, duration: RITUAL.length, ease: 'none' }, 0)
    })
  }, { scope: root })

  return (
    <section id="ritual" className="ritual" ref={root} aria-labelledby="ritual-t" style={{ '--steps': RITUAL.length }}>
      <div className="r-sticky">
        <h2 id="ritual-t">{t.ritualTitulo}</h2>
        <div className="r-visual" aria-hidden="true">
          <div className="r-ring" />
          <img className="r-chair" src={asset('cadeira')} alt="" decoding="async" />
          {RITUAL.map((s) => <div className={`r-tool r-${s.img}`} key={s.img}><img src={asset(s.img)} alt="" /></div>)}
        </div>
        <ol className="r-steps">
          {RITUAL.map((s, i) => (
            <li key={s.img} className={i === ativo ? 'on' : ''}>
              <b aria-hidden="true">{i + 1}</b>
              <h3>{t.ritual[i].titulo}</h3>
              <p>{t.ritual[i].texto}</p>
            </li>
          ))}
        </ol>
        <div className="r-bars" aria-hidden="true">{RITUAL.map((s, i) => <i key={s.img} className={i <= ativo ? 'on' : ''} />)}</div>
      </div>
    </section>
  )
}
