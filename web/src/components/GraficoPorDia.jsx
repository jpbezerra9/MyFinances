import { formatarReal } from '../utils/formatar'

function GraficoPorDia({ dias }) {
  const maior = Math.max(...dias.map((d) => d.total), 0)

  return (
    <div className="dias">
      {dias.map(({ dia, total }) => (
        <div
          key={dia}
          className="dia"
          title={`Dia ${dia}: ${formatarReal(total)}`}
        >
          <div className="dia-area">
            <div
              className={total ? 'dia-barra' : 'dia-barra vazia'}
              style={{ height: `${maior && total ? (total / maior) * 100 : 0}%` }}
            />
          </div>
          <span className="dia-rotulo">
            {dia === 1 || dia % 5 === 0 ? dia : ''}
          </span>
        </div>
      ))}
    </div>
  )
}

export default GraficoPorDia
