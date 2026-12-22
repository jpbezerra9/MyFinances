const formatadorReal = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

// 1234.5 -> "R$ 1.234,50"
export function formatarReal(valor) {
  return formatadorReal.format(valor)
}

// '2026-12-05' -> '05/12/2026'
// Quebra o texto à mão para evitar problema de fuso horário do new Date().
export function formatarData(dataIso) {
  const [ano, mes, dia] = dataIso.split('-')
  return `${dia}/${mes}/${ano}`
}

// '2026-12-05' -> 'dezembro de 2026'
export function nomeDoMes(dataIso) {
  const [ano, mes] = dataIso.split('-')
  const nome = new Date(Number(ano), Number(mes) - 1, 1).toLocaleDateString(
    'pt-BR',
    { month: 'long' },
  )
  return `${nome} de ${ano}`
}
