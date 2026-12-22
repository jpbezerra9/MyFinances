import { formatarData, formatarReal } from '../utils/formatar'

function ListaGastos({ gastos }) {
  // Mais recentes primeiro (datas AAAA-MM-DD ordenam corretamente como texto).
  const ordenados = [...gastos].sort((a, b) => b.data.localeCompare(a.data))

  return (
    <section className="card">
      <h2>Todos os gastos</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th>Data</th>
            <th>Descrição</th>
            <th>Categoria</th>
            <th className="direita">Valor</th>
          </tr>
        </thead>
        <tbody>
          {ordenados.map((g) => (
            <tr key={g.id}>
              <td className="secundario">{formatarData(g.data)}</td>
              <td>{g.descricao}</td>
              <td className="secundario">{g.categoria}</td>
              <td className="direita">{formatarReal(g.valor)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default ListaGastos
