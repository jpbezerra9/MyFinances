import { formatarReal } from '../utils/formatar'

function TotalPorCategoria({ categorias }) {
  const maior = Math.max(...categorias.map((c) => c.total), 0)

  return (
    <section className="card">
      <h2>Total por categoria</h2>
      <ul className="categorias">
        {categorias.map(({ categoria, total }) => (
          <li key={categoria}>
            <div className="categoria-linha">
              <span>{categoria}</span>
              <strong>{formatarReal(total)}</strong>
            </div>
            <div className="barra">
              <div
                className="barra-preenchida"
                style={{ width: `${maior ? (total / maior) * 100 : 0}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TotalPorCategoria
