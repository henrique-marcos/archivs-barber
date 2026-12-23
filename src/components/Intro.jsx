import { useEffect, useState } from 'react'
import { motion, useAnimate, useReducedMotion } from 'framer-motion'
import { Marca } from './Logo'

const jaViu = () => { try { return sessionStorage.getItem('archivs-intro') === '1' } catch { return false } }

/*
  Abertura em forma de corte.
  Tudo vive dentro de UM contentor rodado: a linha da lâmina e a junta das duas
  metades são exatamente a mesma reta, por isso o corte e a linha nunca se desalinham.
  Sequência (segundos): marca aparece 0 > lâmina risca 0.2-0.62 > no instante em que a
  linha chega ao fim as metades abrem (0.62), sem pausa. Só se animam transform/opacity.
*/
export default function Intro({ onDone }) {
  const reduz = useReducedMotion()
  const [show, setShow] = useState(() => !reduz && !jaViu() && !location.hash)
  const [scope, animate] = useAnimate()

  useEffect(() => {
    if (!show) { onDone(); return }
    const root = document.documentElement
    root.classList.add('intro-lock')
    let ativo = true
    const aviso = setTimeout(onDone, 700) // as ferramentas do topo entram enquanto o corte abre
    const abre = [0.7, 0, 0.2, 1]
    const T = 0.62
    animate([
      ['.i-mark', { opacity: 1, scale: 1 }, { duration: 0.35, ease: 'easeOut' }],
      ['.i-blade', { scaleX: 1 }, { duration: T - 0.2, ease: [0.55, 0, 0.3, 1], at: 0.2 }],
      ['.i-edge', { opacity: 1 }, { duration: 0.02, at: T }],
      ['.i-blade', { opacity: 0 }, { duration: 0.12, at: T + 0.02 }],
      ['.i-mark', { opacity: 0, scale: 1.1 }, { duration: 0.22, ease: 'easeIn', at: T }],
      ['.i-top', { y: '-100%' }, { duration: 0.9, ease: abre, at: T }],
      ['.i-bot', { y: '100%' }, { duration: 0.9, ease: abre, at: T }],
    ]).then(() => {
      if (!ativo) return
      setShow(false)
      try { sessionStorage.setItem('archivs-intro', '1') } catch {}
    })
    return () => { ativo = false; clearTimeout(aviso); root.classList.remove('intro-lock') }
  }, [show])

  if (!show) return null
  return (
    <div className="intro" ref={scope} aria-hidden="true">
      <div className="intro-cut">
        <motion.div className="i-half i-top" initial={{ y: 0 }}><motion.i className="i-edge" initial={{ opacity: 0 }} /></motion.div>
        <motion.div className="i-half i-bot" initial={{ y: 0 }}><motion.i className="i-edge" initial={{ opacity: 0 }} /></motion.div>
        <motion.div className="i-blade" initial={{ scaleX: 0 }} />
      </div>
      <motion.div className="i-mark" initial={{ opacity: 0, scale: 0.85 }}><Marca size={72} /></motion.div>
    </div>
  )
}
