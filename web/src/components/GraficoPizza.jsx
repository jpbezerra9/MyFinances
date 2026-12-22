import { useState } from 'react'
import Icone from './Icone'
import { estiloCategoria } from '../utils/categorias'
import { formatarReal } from '../utils/formatar'

const RAIO = 70
const CIRCUNFERENCIA = 2 * Math.PI * RAIO
const FOLGA = 3 // espaço entre fatias

function GraficoPizza({ categorias, total }) {
  // Categoria destacada (mouse ou teclado), ligando fatia e legenda.
  const [ativa, setAtiva] = useState(null)

  const fatias = categorias.map(({ categoria, total: valor }, i) => {
    const inicio =
      (categorias.slice(0, i).reduce((s, c) => s + c.total, 0) / total) *
      CIRCUNFERENCIA
    const tamanho = (valor / total) * CIRCUNFERENCIA
    return {
      categoria,
      valor,
      tamanho,
      inicio,
      percentual: Math.round((valor / total) * 100),
    }
  })

  const destacada = fatias.find((f) => f.categoria === ativa)

  return (
    <div className="pizza">
      <div className="pizza-grafico">
        <svg viewBox="0 0 200 200" role="img" aria-label="Gastos por categoria">
          <g transform="rotate(-90 100 100)">
            {fatias.map(({ categoria, tamanho, inicio }) => (
              <circle
                key={categoria}
                cx="100"
                cy="100"
                r={RAIO}
                fill="none"
                stroke={estiloCategoria(categoria).cor}
                strokeWidth={ativa === categoria ? 30 : 24}
                strokeDasharray={`${Math.max(tamanho - FOLGA, 0)} ${CIRCUNFERENCIA}`}
                strokeDashoffset={-inicio}
                opacity={ativa && ativa !== categoria ? 0.25 : 1}
                className="fatia"
                onMouseEnter={() => setAtiva(categoria)}
                onMouseLeave={() => setAtiva(null)}
              />
            ))}
          </g>
        </svg>

        <div className="pizza-centro">
          <span className="rotulo">{destacada ? destacada.categoria : 'Total'}</span>
          <strong>{formatarReal(destacada ? destacada.valor : total)}</strong>
          {destacada && <span className="rotulo">{destacada.percentual}% do total</span>}
        </div>
      </div>

      <ul className="legenda">
        {fatias.map(({ categoria, valor, percentual }) => {
          const { cor, icone } = estiloCategoria(categoria)
          const classe =
            ativa === categoria ? 'ativa' : ativa ? 'apagada' : ''
          return (
            <li
              key={categoria}
              className={classe}
              tabIndex={0}
              onMouseEnter={() => setAtiva(categoria)}
              onMouseLeave={() => setAtiva(null)}
              onFocus={() => setAtiva(categoria)}
              onBlur={() => setAtiva(null)}
            >
              <span className="legenda-ponto" style={{ background: cor }} />
              <span className="chip-icone chip-pequeno" style={{ color: cor }}>
                <Icone nome={icone} tamanho={18} />
              </span>
              <span className="legenda-nome">{categoria}</span>
              <span className="rotulo">{percentual}%</span>
              <strong>{formatarReal(valor)}</strong>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default GraficoPizza
