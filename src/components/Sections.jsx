import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { SHOP, SERVICOS, EQUIPA, AVALIACOES_SAO_EXEMPLO, HORARIO, mapaLink, mapaEmbed } from '../data'
import { asset, useEstado } from '../hooks'
import { useLang } from '../i18n'
import { marcar } from './Nav'
import { Marca } from './Logo'

export function Servicos() {
  const { t } = useLang()
  return (
    <section id="servicos" className="sec servicos" aria-labelledby="serv-t">
      <div className="sec-head">
        <h2 id="serv-t">{t.servTitulo}</h2>
        <p>{t.servSub}</p>
      </div>
      <ul className="price">
        {SERVICOS.map((s, i) => (
          <li key={i}>
            <a {...marcar}>
              <span className="p-nome">{t.servicos[i].nome}</span>
              <span className="p-nota">{t.servicos[i].nota}</span>
              <span className="p-tempo">{s.tempo}</span>
              <span className="p-preco">{s.preco}€</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Perfil() {
  const { t } = useLang()
  const ref = useRef(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduz ? [1, 1] : [1.14, 1])
  const clip = useTransform(scrollYProgress, [0.05, 0.38], reduz ? ['inset(0% 0%)', 'inset(0% 0%)'] : ['inset(12% 8%)', 'inset(0% 0%)'])
  return (
    <section className="perfil" ref={ref} aria-labelledby="perfil-t">
      <motion.div className="perfil-img" style={{ clipPath: clip }}>
        <motion.picture style={{ scale }}>
          <source media="(max-width: 820px)" srcSet={asset('corte-m')} />
          <img src={asset('corte')} alt={t.perfilAlt} loading="lazy" />
        </motion.picture>
      </motion.div>
      <div className="perfil-copy">
        <h2 id="perfil-t">{t.perfilTitulo}</h2>
        <p>{t.perfilTexto}</p>
      </div>
    </section>
  )
}

export function Equipa() {
  const { t } = useLang()
  return (
    <section id="equipa" className="sec" aria-labelledby="eq-t">
      <div className="sec-head">
        <h2 id="eq-t">{t.eqTitulo}</h2>
        <p>{t.eqSub}</p>
      </div>
      <ul className="team">
        {EQUIPA.map((b, i) => (
          <motion.li key={b.cadeira} whileHover="h" whileTap="h" initial="r">
            <a {...marcar} aria-label={t.marcarCom(b.nome)}>
              <span className="t-num" aria-hidden="true">{b.cadeira}</span>
              <motion.img src={asset(b.img)} alt="" loading="lazy" variants={{ r: { rotate: 24, y: 0, scale: 1 }, h: { rotate: 4, y: -18, scale: 1.08 } }} transition={{ type: 'spring', stiffness: 140, damping: 14 }} />
              <div>
                <h3>{b.nome}</h3>
                <p>{t.foco[i]}</p>
                <span className="t-link">{t.marcarCom(b.nome)}</span>
              </div>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

export function Avaliacoes() {
  const { t } = useLang()
  const ref = useRef(null)
  const [pagina, setPagina] = useState(0)
  const [paginas, setPaginas] = useState(1)
  const [mexeu, setMexeu] = useState(false)

  const medir = useCallback(() => {
    const el = ref.current
    if (!el) return
    const li = el.children[0]
    const passo = li.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0)
    const porVista = Math.max(1, Math.round((el.clientWidth + 1) / passo))
    const total = Math.ceil(el.children.length / porVista)
    setPaginas(total)
    if (el.scrollLeft > 8) setMexeu(true)
    const max = el.scrollWidth - el.clientWidth
    const p = max <= 0 ? 0 : el.scrollLeft >= max - 4 ? total - 1 : Math.round(el.scrollLeft / (passo * porVista))
    setPagina(Math.min(total - 1, p))
  }, [])

  useEffect(() => {
    const el = ref.current
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    el.addEventListener('scroll', medir, { passive: true })
    return () => { ro.disconnect(); el.removeEventListener('scroll', medir) }
  }, [medir])

  const ir = (p) => {
    const el = ref.current
    const li = el.children[0]
    const passo = li.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0)
    const porVista = Math.max(1, Math.round((el.clientWidth + 1) / passo))
    el.scrollTo({ left: p * passo * porVista, behavior: 'smooth' })
  }

  return (
    <section id="avaliacoes" className="sec" aria-labelledby="av-t">
      <div className="sec-head">
        <h2 id="av-t">{t.avTitulo}</h2>
        <p>{t.avSub}</p>
        {AVALIACOES_SAO_EXEMPLO && <p className="demo">{t.avDemo}</p>}
      </div>
      <ul className="reviews" ref={ref} tabIndex={0} aria-label={t.avLabel}>
        {t.avaliacoes.map((a) => (
          <li key={a.autor}>
            <blockquote>{a.texto}</blockquote>
            <p><strong>{a.autor}</strong><span>{a.servico}</span></p>
          </li>
        ))}
      </ul>
      {paginas > 1 && !mexeu && <p className="swipe-hint" aria-hidden="true">{t.swipe}</p>}
      {paginas > 1 && (
        <div className="dots" role="group" aria-label={t.pagGrupo}>
          {Array.from({ length: paginas }, (_, i) => (
            <button key={i} type="button" className={i === pagina ? 'on' : ''} aria-label={t.pag(i + 1, paginas)} aria-current={i === pagina} onClick={() => ir(i)} />
          ))}
        </div>
      )}
    </section>
  )
}

export function Marcar() {
  const { t } = useLang()
  const ref = useRef(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reduz ? [0, 0] : [160, -120])
  const rotate = useTransform(scrollYProgress, [0, 1], reduz ? [0, 0] : [18, -14])
  return (
    <section className="cta" ref={ref} aria-labelledby="cta-t">
      <motion.img src={asset('navalha')} alt="" style={{ x, rotate }} loading="lazy" />
      <h2 id="cta-t">{t.ctaTitulo}</h2>
      <a className="btn big" {...marcar}>{t.marcarApp}</a>
    </section>
  )
}

function Mapa() {
  const { lang, t } = useLang()
  const box = useRef(null)
  const [ativo, setAtivo] = useState(false)
  // volta a bloquear quando o mapa sai do ecrã, para não prender o scroll
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setAtivo(false) })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  return (
    <div className="map" ref={box}>
      <iframe title={t.mapaTitulo} src={mapaEmbed(t.mapaHl)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen key={lang} />
      {!ativo && <button type="button" className="map-lock" onClick={() => setAtivo(true)}><span>{t.mapaToque}</span></button>}
    </div>
  )
}

export function Contactos() {
  const { t } = useLang()
  const estado = useEstado()
  const semana = [1, 2, 3, 4, 5, 6, 0]
  return (
    <section id="contactos" className="sec contact" aria-labelledby="ct-t">
      <div>
        <h2 id="ct-t">{t.ctTitulo}</h2>
        <p className="addr">{SHOP.morada}</p>
        <p>
          {SHOP.telefoneFicticio
            ? <span className="tel">{SHOP.telefone}</span>
            : <a className="tel" href={`tel:+351${SHOP.telefone.replace(/\s/g, '')}`}>{SHOP.telefone}</a>}
        </p>
        <a className="btn ghost" href={mapaLink()} target="_blank" rel="noopener noreferrer">{t.abrirMapa}</a>
      </div>
      <div>
        <p className={`status ${estado.aberto ? 'open' : ''}`}><i />{estado.texto}</p>
        <table className="hours">
          <caption className="sr">{t.horario}</caption>
          <tbody>
            {semana.map((d) => (
              <tr key={d} className={d === estado.dia ? 'today' : ''}>
                <th scope="row">{t.dias[d]}{d === estado.dia && <span className="sr"> {t.hoje}</span>}</th>
                <td>{HORARIO[d] ? `${t.hora(HORARIO[d][0])} – ${t.hora(HORARIO[d][1])}` : t.fechado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Mapa />
    </section>
  )
}

export function Rodape() {
  const { t } = useLang()
  return (
    <footer className="foot">
      <div className="foot-brand"><Marca size={40} /><span>{SHOP.nome}</span></div>
      <p>© {new Date().getFullYear()} {SHOP.nome} {t.rodapeBarb}, {SHOP.morada}</p>
      <p>{t.dev} <strong>WebSkale</strong></p>
    </footer>
  )
}
