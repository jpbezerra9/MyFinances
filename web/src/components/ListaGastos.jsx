import Icone from './Icone'
import { estiloCategoria } from '../utils/categorias'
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
          {ordenados.map((g) => {
            const { cor, icone } = estiloCategoria(g.categoria)
            return (
              <tr key={g.id}>
                <td className="secundario">{formatarData(g.data)}</td>
                <td>{g.descricao}</td>
                <td>
                  <span className="etiqueta-categoria">
                    <span style={{ color: cor, display: 'inline-flex' }}>
                      <Icone nome={icone} tamanho={16} />
                    </span>
                    {g.categoria}
                  </span>
                </td>
                <td className="direita">{formatarReal(g.valor)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

export default ListaGastos
