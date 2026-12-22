import Icone from './Icone'
import { formatarReal } from '../utils/formatar'

function ResumoMes({ total, mes, quantidade, maior, media, topCategoria }) {
  return (
    <section className="resumo">
      <div className="destaque">
        <span className="chip-icone chip-escuro">
          <Icone nome="carteira" tamanho={22} />
        </span>
        <h1>Gastos de {mes}</h1>
        <p className="destaque-valor">{formatarReal(total)}</p>
        <p className="destaque-nota">{quantidade} gastos no mês</p>
      </div>

      <ul className="indicadores">
        <li className="indicador">
          <span className="chip-icone">
            <Icone nome="alta" />
          </span>
          <p className="rotulo">Maior gasto</p>
          <p className="indicador-valor">{formatarReal(maior.valor)}</p>
          <p className="rotulo">{maior.descricao}</p>
        </li>
        <li className="indicador">
          <span className="chip-icone">
            <Icone nome="soma" />
          </span>
          <p className="rotulo">Média por gasto</p>
          <p className="indicador-valor">{formatarReal(media)}</p>
          <p className="rotulo">{quantidade} lançamentos</p>
        </li>
        <li className="indicador">
          <span className="chip-icone">
            <Icone nome="etiqueta" />
          </span>
          <p className="rotulo">Categoria líder</p>
          <p className="indicador-valor">{topCategoria.categoria}</p>
          <p className="rotulo">{topCategoria.percentual}% do total</p>
        </li>
      </ul>
    </section>
  )
}

export default ResumoMes
