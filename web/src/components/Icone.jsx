// Ícones de contorno, todos com o mesmo traço e tamanho (24x24).
const caminhos = {
  carteira: (
    <>
      <path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="M3 7V6a2 2 0 0 1 2-2h12" />
      <path d="M16 14h2" />
    </>
  ),
  casa: (
    <>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  talheres: (
    <>
      <path d="M5 3v5a2 2 0 0 0 4 0V3M7 11v10" />
      <path d="M17 21V3c-2 1-3 4-3 8h3" />
    </>
  ),
  carro: (
    <>
      <path d="M4 16v-3l2-5h12l2 5v3H4z" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
    </>
  ),
  lazer: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5l5 3.5-5 3.5z" />
    </>
  ),
  saude: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  etiqueta: (
    <>
      <path d="M20 12l-8 8-9-9V3h8l9 9z" />
      <circle cx="7.5" cy="7.5" r="1" />
    </>
  ),
  pizza: <path d="M21 12A9 9 0 1 1 12 3v9h9z" />,
  barras: <path d="M5 20V10M12 20V4M19 20v-7" />,
  calendario: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </>
  ),
  alta: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  soma: <path d="M18 5H7l6 7-6 7h11" />,
}

function Icone({ nome, tamanho = 20 }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {caminhos[nome] ?? caminhos.etiqueta}
    </svg>
  )
}

export default Icone
