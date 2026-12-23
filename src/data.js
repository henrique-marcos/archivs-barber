// ============================================================
//  DADOS QUE PODE QUERER ALTERAR (os textos estão em src/i18n.jsx)
// ============================================================
export const SHOP = {
  nome: 'Archivs',
  // Troque pelo link direto da barbearia no AppBarber
  appbarber: 'https://appbarber.com',
  morada: 'Esgueira, Aveiro',
  // Para o mapa ficar no sítio exato, troque pela rua e número reais (ex.: 'Rua X 10, Esgueira, Aveiro')
  localMapa: 'Esgueira, Aveiro, Portugal',
  // Número fictício: substitua e mude telefoneFicticio para false
  telefone: '912 000 000',
  telefoneFicticio: true,
}
export const mapaLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.localMapa)}`
export const mapaEmbed = (hl) => `https://www.google.com/maps?q=${encodeURIComponent(SHOP.localMapa)}&hl=${hl}&z=15&output=embed`

// 0 = domingo ... 6 = sábado. null = fechado. Horas em minutos.
const h = (a, b) => [a * 60, b * 60]
export const HORARIO = [null, null, h(9, 19), h(9, 19), h(9, 19), h(9, 19), h(9, 19)]

// Só o preço do corte (15€) foi confirmado. Os restantes são propostas. Mesma ordem dos nomes em i18n.jsx
export const SERVICOS = [
  { preco: 15, tempo: '35 min' }, { preco: 23, tempo: '55 min' }, { preco: 10, tempo: '25 min' },
  { preco: 12, tempo: '30 min' }, { preco: 4, tempo: '10 min' }, { preco: 6, tempo: '15 min' },
]
export const RITUAL = [{ img: 'tesoura' }, { img: 'maquina' }, { img: 'navalha' }, { img: 'pincel' }]
// Substituir pelos nomes verdadeiros (a especialidade de cada um está em i18n.jsx, "foco")
export const EQUIPA = [
  { cadeira: 1, nome: 'Rui', img: 'maquina' },
  { cadeira: 2, nome: 'Diogo', img: 'navalha' },
  { cadeira: 3, nome: 'André', img: 'tesoura' },
]
export const AVALIACOES_SAO_EXEMPLO = true
