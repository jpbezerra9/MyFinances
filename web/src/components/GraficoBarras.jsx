import Icone from './Icone'
import { estiloCategoria } from '../utils/categorias'
import { formatarReal } from '../utils/formatar'

function GraficoBarras({ categorias }) {
  const maior = Math.max(...categorias.map((c) => c.total), 0)

  return (
    <ul className="categorias">
      {categorias.map(({ categoria, total }) => {
        const { cor, icone } = estiloCategoria(categoria)
        return (
          <li key={categoria}>
            <div className="categoria-linha">
              <span className="categoria-nome">
                <span className="chip-icone chip-pequeno" style={{ color: cor }}>
                  <Icone nome={icone} tamanho={18} />
                </span>
                {categoria}
              </span>
              <strong>{formatarReal(total)}</strong>
            </div>
            <div className="barra">
              <div
                className="barra-preenchida"
                style={{
                  width: `${maior ? (total / maior) * 100 : 0}%`,
                  background: cor,
                }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default GraficoBarras
