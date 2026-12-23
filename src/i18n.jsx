import { createContext, useContext, useEffect, useState } from 'react'

// Todos os textos do site, nos 3 idiomas. Para corrigir uma frase, é só mudar aqui.
const DIAS = {
  pt: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
}
const h24 = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const hpt = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`

export const T = {
  pt: {
    nome: 'Português', html: 'pt-PT', mapaHl: 'pt-PT',
    titulo: 'Archivs Barbearia | Corte e barba em Esgueira, Aveiro',
    descricao: 'Barbearia em Esgueira, Aveiro. Corte desde 15€, barba e acabamento. Marque online em segundos pelo AppBarber.',
    skip: 'Saltar para o conteúdo', navPrincipal: 'Principal', menu: 'Menu', abrirMenu: 'Abrir menu', fecharMenu: 'Fechar menu', idioma: 'Idioma',
    links: { servicos: 'Serviços', equipa: 'Equipa', avaliacoes: 'Avaliações', contactos: 'Contactos' },
    marcar: 'Marcar', marcarApp: 'Marcar no AppBarber', verPrecos: 'Ver preços',
    heroH1: 'Corte, barba e acabamento em Esgueira.',
    hora: hpt, dias: DIAS.pt, fechado: 'Fechado', hoje: '(hoje)',
    aberto: (h) => `Aberto agora, fecha às ${h}`,
    abreQuando: (q, h) => `Fechado, abre ${q} às ${h}`,
    quando: (off, d) => (off === 0 ? 'hoje' : off === 1 ? 'amanhã' : DIAS.pt[d].toLowerCase()),
    ritualTitulo: 'Como é um corte na Archivs',
    ritual: [
      { titulo: 'A tesoura decide a forma', texto: 'Primeiro ouvimos o que quer. Depois o topo é talhado à tesoura, madeixa a madeixa.' },
      { titulo: 'A máquina faz o degradê', texto: 'Transições limpas, sem degraus, confirmadas de perfil e a contraluz.' },
      { titulo: 'A navalha fecha as linhas', texto: 'Contornos da testa, patilhas e barba desenhados com precisão.' },
      { titulo: 'O pincel limpa o fim', texto: 'Sai sem um pelo no pescoço, penteado e pronto para a rua.' },
    ],
    servTitulo: 'Serviços e preços', servSub: 'Toque num serviço para escolher o dia e a hora no AppBarber.',
    servicos: [
      { nome: 'Corte', nota: 'Tesoura ou máquina, com lavagem rápida' },
      { nome: 'Corte + barba', nota: 'O serviço completo, numa só cadeira' },
      { nome: 'Barba', nota: 'Desenho à navalha e toalha quente' },
      { nome: 'Corte criança', nota: 'Até aos 12 anos' },
      { nome: 'Sobrancelhas', nota: 'Alinhamento à navalha' },
      { nome: 'Lavagem + styling', nota: 'Para sair pronto' },
    ],
    perfilTitulo: 'Um bom degradê vê\u2011se de perfil.', perfilTexto: 'É por aí que conferimos cada corte antes de o deixar levantar da cadeira.',
    perfilAlt: 'Cliente de perfil a receber acabamento de degradê à máquina',
    eqTitulo: 'Três cadeiras, três especialidades', eqSub: 'Escolha o seu barbeiro no momento da marcação.',
    marcarCom: (n) => `Marcar com ${n}`,
    foco: ['Degradês e cortes modernos', 'Barba e navalha', 'Tesoura e cortes clássicos'],
    avTitulo: 'O que dizem na cadeira', avSub: 'Opiniões de quem já passou pela cadeira.',
    avDemo: 'Textos de exemplo. As avaliações reais dos clientes entram aqui.',
    avLabel: 'Avaliações, deslize para ver mais', swipe: 'Deslize para ver mais', pagGrupo: 'Escolher página de avaliações', pag: (i, n) => `Página ${i} de ${n}`,
    avaliacoes: [
      { texto: 'Aqui aparece a opinião de um cliente sobre o corte, o atendimento e o ambiente.', autor: 'Cliente exemplo A', servico: 'Corte' },
      { texto: 'Um segundo espaço para uma avaliação verdadeira, copiada do Google ou do AppBarber com autorização.', autor: 'Cliente exemplo B', servico: 'Corte + barba' },
      { texto: 'Frases curtas e concretas funcionam melhor: o que pediu, como ficou, se vai voltar.', autor: 'Cliente exemplo C', servico: 'Barba' },
      { texto: 'Outro espaço de exemplo para uma opinião real sobre o ambiente e o tempo de espera.', autor: 'Cliente exemplo D', servico: 'Corte' },
      { texto: 'Mais uma avaliação de exemplo. Pode ter quantas quiser: o carrossel ajusta-se sozinho.', autor: 'Cliente exemplo E', servico: 'Corte + barba' },
    ],
    ctaTitulo: 'A sua cadeira está à espera.',
    ctTitulo: 'Onde estamos', abrirMapa: 'Abrir no Google Maps', horario: 'Horário semanal',
    mapaTitulo: 'Mapa com a localização da Archivs, em Esgueira, Aveiro', mapaToque: 'Tocar para mexer no mapa',
    rodapeBarb: 'Barbearia', dev: 'Desenvolvido por',
  },
  en: {
    nome: 'English', html: 'en', mapaHl: 'en',
    titulo: 'Archivs Barbershop | Haircuts and beards in Esgueira, Aveiro',
    descricao: 'Barbershop in Esgueira, Aveiro, Portugal. Haircuts from €15, beard trims and finishing. Book online in seconds with AppBarber.',
    skip: 'Skip to content', navPrincipal: 'Main', menu: 'Menu', abrirMenu: 'Open menu', fecharMenu: 'Close menu', idioma: 'Language',
    links: { servicos: 'Services', equipa: 'Team', avaliacoes: 'Reviews', contactos: 'Contact' },
    marcar: 'Book', marcarApp: 'Book on AppBarber', verPrecos: 'See prices',
    heroH1: 'Haircuts, beards and finishing in Esgueira.',
    hora: h24, dias: DIAS.en, fechado: 'Closed', hoje: '(today)',
    aberto: (h) => `Open now, closes at ${h}`,
    abreQuando: (q, h) => `Closed, opens ${q} at ${h}`,
    quando: (off, d) => (off === 0 ? 'today' : off === 1 ? 'tomorrow' : DIAS.en[d]),
    ritualTitulo: 'What a cut at Archivs is like',
    ritual: [
      { titulo: 'The scissors set the shape', texto: 'We listen first. Then the top is cut by hand, lock by lock.' },
      { titulo: 'The clipper blends the fade', texto: 'Clean transitions with no steps, checked in profile and against the light.' },
      { titulo: 'The razor closes the lines', texto: 'Hairline, sideburns and beard drawn with precision.' },
      { titulo: 'The brush finishes it', texto: 'You leave with a clean neck, styled and ready for the street.' },
    ],
    servTitulo: 'Services and prices', servSub: 'Tap a service to pick a day and time on AppBarber.',
    servicos: [
      { nome: 'Haircut', nota: 'Scissors or clipper, with a quick wash' },
      { nome: 'Haircut + beard', nota: 'The full service, in one chair' },
      { nome: 'Beard', nota: 'Razor line-up and hot towel' },
      { nome: 'Kids’ haircut', nota: 'Up to 12 years old' },
      { nome: 'Eyebrows', nota: 'Shaped with a razor' },
      { nome: 'Wash + styling', nota: 'To leave ready' },
    ],
    perfilTitulo: 'A good fade shows from the side.', perfilTexto: 'That is how we check every cut before you get up from the chair.',
    perfilAlt: 'Client in profile getting a clipper fade finish',
    eqTitulo: 'Three chairs, three specialities', eqSub: 'Choose your barber when you book.',
    marcarCom: (n) => `Book with ${n}`,
    foco: ['Fades and modern cuts', 'Beard and razor work', 'Scissor work and classic cuts'],
    avTitulo: 'What they say in the chair', avSub: 'Opinions from people who have sat in our chair.',
    avDemo: 'Sample texts. Real customer reviews go here.',
    avLabel: 'Reviews, swipe to see more', swipe: 'Swipe to see more', pagGrupo: 'Choose a page of reviews', pag: (i, n) => `Page ${i} of ${n}`,
    avaliacoes: [
      { texto: 'This is where a customer’s opinion about the cut, the service and the atmosphere appears.', autor: 'Sample customer A', servico: 'Haircut' },
      { texto: 'A second space for a real review, copied from Google or AppBarber with permission.', autor: 'Sample customer B', servico: 'Haircut + beard' },
      { texto: 'Short, concrete sentences work best: what they asked for, how it turned out, if they will return.', autor: 'Sample customer C', servico: 'Beard' },
      { texto: 'Another sample space for a real opinion about the atmosphere and the waiting time.', autor: 'Sample customer D', servico: 'Haircut' },
      { texto: 'One more sample review. You can have as many as you like: the carousel adjusts itself.', autor: 'Sample customer E', servico: 'Haircut + beard' },
    ],
    ctaTitulo: 'Your chair is waiting.',
    ctTitulo: 'Find us', abrirMapa: 'Open in Google Maps', horario: 'Opening hours',
    mapaTitulo: 'Map showing the location of Archivs in Esgueira, Aveiro', mapaToque: 'Tap to use the map',
    rodapeBarb: 'Barbershop', dev: 'Developed by',
  },
  es: {
    nome: 'Español', html: 'es', mapaHl: 'es',
    titulo: 'Archivs Barbería | Corte y barba en Esgueira, Aveiro',
    descricao: 'Barbería en Esgueira, Aveiro, Portugal. Corte desde 15€, barba y acabado. Reserva online en segundos con AppBarber.',
    skip: 'Saltar al contenido', navPrincipal: 'Principal', menu: 'Menú', abrirMenu: 'Abrir menú', fecharMenu: 'Cerrar menú', idioma: 'Idioma',
    links: { servicos: 'Servicios', equipa: 'Equipo', avaliacoes: 'Opiniones', contactos: 'Contacto' },
    marcar: 'Reservar', marcarApp: 'Reservar en AppBarber', verPrecos: 'Ver precios',
    heroH1: 'Corte, barba y acabado en Esgueira.',
    hora: h24, dias: DIAS.es, fechado: 'Cerrado', hoje: '(hoy)',
    aberto: (h) => `Abierto ahora, cierra a las ${h}`,
    abreQuando: (q, h) => `Cerrado, abre ${q} a las ${h}`,
    quando: (off, d) => (off === 0 ? 'hoy' : off === 1 ? 'mañana' : 'el ' + DIAS.es[d].toLowerCase()),
    ritualTitulo: 'Cómo es un corte en Archivs',
    ritual: [
      { titulo: 'La tijera decide la forma', texto: 'Primero escuchamos lo que quieres. Después la parte superior se corta a tijera, mechón a mechón.' },
      { titulo: 'La máquina hace el degradado', texto: 'Transiciones limpias, sin escalones, comprobadas de perfil y a contraluz.' },
      { titulo: 'La navaja cierra las líneas', texto: 'Contornos de la frente, patillas y barba dibujados con precisión.' },
      { titulo: 'El pincel limpia el final', texto: 'Sales sin un solo pelo en el cuello, peinado y listo para la calle.' },
    ],
    servTitulo: 'Servicios y precios', servSub: 'Toca un servicio para elegir día y hora en AppBarber.',
    servicos: [
      { nome: 'Corte', nota: 'Tijera o máquina, con lavado rápido' },
      { nome: 'Corte + barba', nota: 'El servicio completo, en una sola silla' },
      { nome: 'Barba', nota: 'Perfilado a navaja y toalla caliente' },
      { nome: 'Corte niño', nota: 'Hasta los 12 años' },
      { nome: 'Cejas', nota: 'Perfilado a navaja' },
      { nome: 'Lavado + peinado', nota: 'Para salir listo' },
    ],
    perfilTitulo: 'Un buen degradado se ve de perfil.', perfilTexto: 'Así revisamos cada corte antes de dejarte levantar de la silla.',
    perfilAlt: 'Cliente de perfil recibiendo el acabado de un degradado a máquina',
    eqTitulo: 'Tres sillas, tres especialidades', eqSub: 'Elige a tu barbero al hacer la reserva.',
    marcarCom: (n) => `Reservar con ${n}`,
    foco: ['Degradados y cortes modernos', 'Barba y navaja', 'Tijera y cortes clásicos'],
    avTitulo: 'Lo que dicen en la silla', avSub: 'Opiniones de quienes ya se han sentado en nuestra silla.',
    avDemo: 'Textos de ejemplo. Aquí van las opiniones reales de los clientes.',
    avLabel: 'Opiniones, desliza para ver más', swipe: 'Desliza para ver más', pagGrupo: 'Elegir página de opiniones', pag: (i, n) => `Página ${i} de ${n}`,
    avaliacoes: [
      { texto: 'Aquí aparece la opinión de un cliente sobre el corte, la atención y el ambiente.', autor: 'Cliente de ejemplo A', servico: 'Corte' },
      { texto: 'Un segundo espacio para una opinión verdadera, copiada de Google o de AppBarber con permiso.', autor: 'Cliente de ejemplo B', servico: 'Corte + barba' },
      { texto: 'Las frases cortas y concretas funcionan mejor: qué pidió, cómo quedó, si va a volver.', autor: 'Cliente de ejemplo C', servico: 'Barba' },
      { texto: 'Otro espacio de ejemplo para una opinión real sobre el ambiente y el tiempo de espera.', autor: 'Cliente de ejemplo D', servico: 'Corte' },
      { texto: 'Una opinión de ejemplo más. Puede haber las que quieras: el carrusel se ajusta solo.', autor: 'Cliente de ejemplo E', servico: 'Corte + barba' },
    ],
    ctaTitulo: 'Tu silla te está esperando.',
    ctTitulo: 'Dónde estamos', abrirMapa: 'Abrir en Google Maps', horario: 'Horario semanal',
    mapaTitulo: 'Mapa con la ubicación de Archivs, en Esgueira, Aveiro', mapaToque: 'Toca para usar el mapa',
    rodapeBarb: 'Barbería', dev: 'Desarrollado por',
  },
}

export const LANGS = ['pt', 'en', 'es']
const Ctx = createContext({ lang: 'pt', t: T.pt, setLang: () => {} })
export const useLang = () => useContext(Ctx)

function inicial() {
  try { const s = localStorage.getItem('archivs-lang'); if (LANGS.includes(s)) return s } catch {}
  const n = (navigator.language || 'pt').slice(0, 2).toLowerCase()
  return LANGS.includes(n) ? n : 'pt'
}

export function LangProvider({ children }) {
  const [lang, set] = useState(inicial)
  const t = T[lang]
  useEffect(() => {
    document.documentElement.lang = t.html
    document.title = t.titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.descricao)
  }, [lang])
  const setLang = (l) => { set(l); try { localStorage.setItem('archivs-lang', l) } catch {} }
  return <Ctx.Provider value={{ lang, t, setLang }}>{children}</Ctx.Provider>
}
