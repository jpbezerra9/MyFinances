import { useState } from 'react'
import Icone from './Icone'
import GraficoBarras from './GraficoBarras'
import GraficoPizza from './GraficoPizza'
import GraficoPorDia from './GraficoPorDia'

const abas = [
  { id: 'pizza', rotulo: 'Pizza', icone: 'pizza' },
  { id: 'barras', rotulo: 'Barras', icone: 'barras' },
  { id: 'dia', rotulo: 'Por dia', icone: 'calendario' },
]

function Graficos({ categorias, dias, total }) {
  const [aba, setAba] = useState('pizza')

  return (
    <section className="card">
      <div className="card-topo">
        <h2>{aba === 'dia' ? 'Gastos por dia' : 'Gastos por categoria'}</h2>
        <div className="abas" role="tablist">
          {abas.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={aba === a.id}
              className={aba === a.id ? 'aba ativa' : 'aba'}
              onClick={() => setAba(a.id)}
            >
              <Icone nome={a.icone} tamanho={16} />
              {a.rotulo}
            </button>
          ))}
        </div>
      </div>

      {aba === 'pizza' && <GraficoPizza categorias={categorias} total={total} />}
      {aba === 'barras' && <GraficoBarras categorias={categorias} />}
      {aba === 'dia' && <GraficoPorDia dias={dias} />}
    </section>
  )
}

export default Graficos
