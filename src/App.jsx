import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LangProvider, useLang } from './i18n'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ritual from './components/Ritual'
import { Servicos, Perfil, Equipa, Avaliacoes, Marcar, Contactos, Rodape } from './components/Sections'

gsap.registerPlugin(ScrollTrigger)
// iOS: a barra de endereços a esconder-se não deve recalcular as animações de scroll
ScrollTrigger.config({ ignoreMobileResize: true })

function Site() {
  const { t } = useLang()
  const [pronto, setPronto] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#conteudo">{t.skip}</a>
      <Intro onDone={() => setPronto(true)} />
      <Nav />
      <main id="conteudo">
        <Hero pronto={pronto} />
        <Ritual />
        <Servicos />
        <Perfil />
        <Equipa />
        <Avaliacoes />
        <Marcar />
        <Contactos />
      </main>
      <Rodape />
    </MotionConfig>
  )
}

export default function App() {
  return <LangProvider><Site /></LangProvider>
}
