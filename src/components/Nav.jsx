import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { SHOP } from '../data'
import { Marca } from './Logo'
import { useLang } from '../i18n'
import LangSwitch from './LangSwitch'

const IDS = ['servicos', 'equipa', 'avaliacoes', 'contactos']
export const marcar = { href: SHOP.appbarber, target: '_blank', rel: 'noopener noreferrer' }

export default function Nav() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [barra, setBarra] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => { setSolid(y > 40); setBarra(y > window.innerHeight * 0.7) })
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(false)
    const r = () => window.innerWidth > 820 && setOpen(false)
    addEventListener('keydown', k); addEventListener('resize', r)
    return () => { removeEventListener('keydown', k); removeEventListener('resize', r) }
  }, [open])
  return (
    <>
      <header className={`nav ${solid || open ? 'solid' : ''}`}>
        <a href="#topo" className="brand" onClick={() => setOpen(false)}><Marca /> <span>{SHOP.nome}</span></a>
        <nav aria-label={t.navPrincipal} className="nav-links">
          {IDS.map((id) => <a key={id} href={`#${id}`}>{t.links[id]}</a>)}
        </nav>
        <a className="btn small nav-cta" {...marcar}>{t.marcar}</a>
        <LangSwitch />
        <button className={`burger ${open ? 'on' : ''}`} aria-expanded={open} aria-controls="menu" aria-label={open ? t.fecharMenu : t.abrirMenu} onClick={() => setOpen(!open)}><i /><i /></button>
        <motion.div className="nav-progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" className="menu" aria-label={t.menu} initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}>
            {IDS.map((id) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.links[id]}</a>)}
            <a className="btn" {...marcar}>{t.marcarApp}</a>
          </motion.nav>
        )}
      </AnimatePresence>
      <div className={`dock ${barra && !open ? 'show' : ''}`}>
        <a className="btn" {...marcar} tabIndex={barra ? 0 : -1}>{t.marcarApp}</a>
      </div>
    </>
  )
}
