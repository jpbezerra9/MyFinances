// Arredonda para 2 casas e evita erros de ponto flutuante (0.1 + 0.2).
const arredondar = (n) => Math.round(n * 100) / 100

export function totalDoMes(gastos) {
  return arredondar(gastos.reduce((soma, g) => soma + g.valor, 0))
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
