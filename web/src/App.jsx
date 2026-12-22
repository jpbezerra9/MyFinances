import './App.css'
import { gastos } from './data/gastos'
import {
  maiorGasto,
  totalDoMes,
  totalPorCategoria,
  totalPorDia,
} from './utils/calculos'
import { nomeDoMes } from './utils/formatar'
import ResumoMes from './components/ResumoMes'
import Graficos from './components/Graficos'
import ListaGastos from './components/ListaGastos'

function App() {
  const total = totalDoMes(gastos)
  const categorias = totalPorCategoria(gastos)
  const dias = totalPorDia(gastos)
  const mes = nomeDoMes(gastos[0].data)

  const lider = categorias[0]
  const topCategoria = {
    categoria: lider.categoria,
    percentual: Math.round((lider.total / total) * 100),
  }

  return (
    <main className="dashboard">
      <ResumoMes
        total={total}
        mes={mes}
        quantidade={gastos.length}
        maior={maiorGasto(gastos)}
        media={total / gastos.length}
        topCategoria={topCategoria}
      />
      <Graficos categorias={categorias} dias={dias} total={total} />
      <ListaGastos gastos={gastos} />
    </main>
  )
}

export default App
