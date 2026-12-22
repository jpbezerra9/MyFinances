import './App.css'
import { gastos } from './data/gastos'
import { totalDoMes, totalPorCategoria } from './utils/calculos'
import { nomeDoMes } from './utils/formatar'
import ResumoMes from './components/ResumoMes'
import TotalPorCategoria from './components/TotalPorCategoria'
import ListaGastos from './components/ListaGastos'

function App() {
  const total = totalDoMes(gastos)
  const categorias = totalPorCategoria(gastos)
  const mes = nomeDoMes(gastos[0].data)

  return (
    <main className="dashboard">
      <ResumoMes total={total} mes={mes} quantidade={gastos.length} />
      <TotalPorCategoria categorias={categorias} />
      <ListaGastos gastos={gastos} />
    </main>
  )
}

export default App
