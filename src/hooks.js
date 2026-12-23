import { useEffect, useState } from 'react'
import { HORARIO } from './data'
import { useLang } from './i18n'

export const asset = (n) => `${import.meta.env.BASE_URL}img/${n}.webp`

function agoraEmLisboa() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map((x) => [x.type, x.value])
  )
  return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute }
}
function estado() {
  const { dia, min } = agoraEmLisboa()
  const hoje = HORARIO[dia]
  if (hoje && min >= hoje[0] && min < hoje[1]) return { dia, aberto: true, fecha: hoje[1] }
  for (let i = 0; i <= 7; i++) {
    const d = (dia + i) % 7
    const t = HORARIO[d]
    if (!t || (i === 0 && min >= t[0])) continue
    return { dia, aberto: false, abre: t[0], off: i, diaAbre: d }
  }
  return { dia, aberto: false }
}
export function useEstado() {
  const { t } = useLang()
  const [e, set] = useState(estado)
  useEffect(() => { const i = setInterval(() => set(estado()), 30000); return () => clearInterval(i) }, [])
  const texto = e.aberto ? t.aberto(t.hora(e.fecha)) : e.abre != null ? t.abreQuando(t.quando(e.off, e.diaAbre), t.hora(e.abre)) : t.fechado
  return { ...e, texto }
}
