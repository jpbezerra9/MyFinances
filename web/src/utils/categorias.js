// Cor e ícone de cada categoria. As 3 primeiras vêm da paleta; as outras
// são de matizes bem diferentes (coral e violeta) para não se confundirem.
const estilos = {
  Moradia: { cor: '#E1FD0A', icone: 'casa' },
  Alimentação: { cor: '#98BAFF', icone: 'talheres' },
  Saúde: { cor: '#E7E8EA', icone: 'saude' },
  Transporte: { cor: '#FF8A65', icone: 'carro' },
  Lazer: { cor: '#B388FF', icone: 'lazer' },
}

const padrao = { cor: '#6b6f78', icone: 'etiqueta' }

export function estiloCategoria(nome) {
  return estilos[nome] ?? padrao
}
