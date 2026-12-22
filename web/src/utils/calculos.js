// Arredonda para 2 casas e evita erros de ponto flutuante (0.1 + 0.2).
const arredondar = (n) => Math.round(n * 100) / 100

export function totalDoMes(gastos) {
  return arredondar(gastos.reduce((soma, g) => soma + g.valor, 0))
}

export function maiorGasto(gastos) {
  return gastos.reduce((maior, g) => (g.valor > maior.valor ? g : maior))
}

// Devolve um item por dia do mês: [{ dia, total }], inclusive dias sem gasto.
export function totalPorDia(gastos) {
  const [ano, mes] = gastos[0].data.split('-').map(Number)
  const diasNoMes = new Date(ano, mes, 0).getDate()
  const somas = Array.from({ length: diasNoMes }, (_, i) => ({
    dia: i + 1,
    total: 0,
  }))
  for (const g of gastos) {
    somas[Number(g.data.split('-')[2]) - 1].total += g.valor
  }
  return somas.map((d) => ({ ...d, total: arredondar(d.total) }))
}

// Devolve [{ categoria, total }] do maior total para o menor.
export function totalPorCategoria(gastos) {
  const somas = {}
  for (const g of gastos) {
    somas[g.categoria] = (somas[g.categoria] ?? 0) + g.valor
  }
  return Object.entries(somas)
    .map(([categoria, total]) => ({ categoria, total: arredondar(total) }))
    .sort((a, b) => b.total - a.total)
}
