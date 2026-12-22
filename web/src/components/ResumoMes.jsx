import { formatarReal } from '../utils/formatar'

function ResumoMes({ total, mes, quantidade }) {
  return (
    <header className="cabecalho">
      <h1>Gastos de {mes}</h1>
      <p className="resumo-valor">{formatarReal(total)}</p>
      <p className="rotulo">{quantidade} gastos no mês</p>
    </header>
  )
}

export default ResumoMes
