function OrderBookRow({ price, amount, total, type }: { price: string; amount: string; total: string; type: 'ask' | 'bid' }) {
  const pct = parseFloat(total) / 5
  return (
    <div className="relative flex items-center text-xs font-mono py-1 px-2">
      <div
        className={`absolute inset-y-0 right-0 ${type === 'bid' ? 'bg-green-candle/8' : 'bg-red-candle/8'}`}
        style={{ width: `${Math.min(pct * 100, 100)}%` }}
      />
      <span className={`relative w-1/3 ${type === 'bid' ? 'text-green-candle' : 'text-red-candle'}`}>{price}</span>
      <span className="relative w-1/3 text-gray-text text-right">{amount}</span>
      <span className="relative w-1/3 text-gray-text/60 text-right">{total}</span>
    </div>
  )
}

function MiniChart() {
  const points = [20, 35, 28, 45, 40, 55, 48, 62, 58, 70, 65, 75, 72, 80, 78, 85, 82, 90, 88, 95]
  const max = Math.max(...points)
  const min = Math.min(...points)
  const range = max - min
  const width = 300
  const height = 80
  const stepX = width / (points.length - 1)

  const pathD = points
    .map((p, i) => {
      const x = i * stepX
      const y = height - ((p - min) / range) * height
      return `${i === 0 ? 'M' : 'L'}${x},${y}`
    })
    .join(' ')

  const areaD = pathD + ` L${width},${height} L0,${height} Z`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-20">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#chartGrad)" />
      <path d={pathD} fill="none" stroke="#00ff88" strokeWidth="1.5" />
    </svg>
  )
}

export default function TradingPreview() {
  const asks = [
    { price: '—', amount: '—', total: '2.1' },
    { price: '—', amount: '—', total: '1.8' },
    { price: '—', amount: '—', total: '3.2' },
    { price: '—', amount: '—', total: '1.5' },
    { price: '—', amount: '—', total: '4.0' },
  ]
  const bids = [
    { price: '—', amount: '—', total: '2.5' },
    { price: '—', amount: '—', total: '1.9' },
    { price: '—', amount: '—', total: '3.8' },
    { price: '—', amount: '—', total: '2.2' },
    { price: '—', amount: '—', total: '1.7' },
  ]

  return (
    <section id="trading" className="relative py-24 px-4">
      <div className="section-divider mb-24" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs text-green-primary font-semibold tracking-widest uppercase font-mono">
            Trading Terminal
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-white">
            Interfaz de{' '}
            <span className="text-green-primary">nivel profesional</span>
          </h2>
          <p className="text-gray-text mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Vista previa de la terminal de trading. Datos ilustrativos — la plataforma aun no esta operativa.
          </p>
        </div>

        {/* Trading Interface Mock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Chart Area */}
          <div className="lg:col-span-8 glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-white font-bold text-lg font-mono">BTC/USDT</span>
                <span className="text-xs px-2 py-0.5 rounded bg-green-primary/10 text-green-primary font-mono">SPOT</span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-gray-text">
                <span>24h Vol: —</span>
                <span>High: —</span>
                <span>Low: —</span>
              </div>
            </div>

            {/* Price display */}
            <div className="mb-4">
              <span className="text-3xl font-bold text-white font-mono">— USDT</span>
            </div>

            {/* Mini chart */}
            <div className="rounded-xl bg-dark-light/50 p-4 border border-gray-border/30">
              <MiniChart />
              <div className="flex justify-between mt-2 text-xs font-mono text-gray-text/50">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>24:00</span>
              </div>
            </div>

            {/* Trade type tabs */}
            <div className="flex gap-2 mt-4">
              {['Limit', 'Market', 'Stop-Limit'].map((tab, i) => (
                <button
                  key={tab}
                  className={`text-xs font-mono px-4 py-2 rounded-lg transition-all ${
                    i === 0
                      ? 'bg-green-primary/10 text-green-primary border border-green-primary/20'
                      : 'text-gray-text hover:text-white border border-gray-border/30'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Order Book */}
          <div className="lg:col-span-4 glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4 font-mono">Libro de Ordenes</h3>

            {/* Headers */}
            <div className="flex text-xs font-mono text-gray-text/50 mb-2 px-2">
              <span className="w-1/3">Precio</span>
              <span className="w-1/3 text-right">Cantidad</span>
              <span className="w-1/3 text-right">Total</span>
            </div>

            {/* Asks */}
            <div className="space-y-0.5 mb-3">
              {asks.map((a, i) => (
                <OrderBookRow key={`ask-${i}`} {...a} type="ask" />
              ))}
            </div>

            {/* Spread */}
            <div className="text-center py-2 border-y border-gray-border/30">
              <span className="text-lg font-bold text-white font-mono">—</span>
              <span className="text-xs text-gray-text ml-2 font-mono">Spread: —</span>
            </div>

            {/* Bids */}
            <div className="space-y-0.5 mt-3">
              {bids.map((b, i) => (
                <OrderBookRow key={`bid-${i}`} {...b} type="bid" />
              ))}
            </div>

            {/* Recent trades */}
            <div className="mt-6 pt-4 border-t border-gray-border/30">
              <h4 className="text-xs font-mono text-gray-text/50 mb-3">Ultimas Operaciones</h4>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex justify-between text-xs font-mono py-1">
                  <span className="text-gray-text">—</span>
                  <span className="text-gray-text/60">—</span>
                  <span className="text-gray-text/40">—</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-gray-text/40 mt-6 font-mono">
          * Interfaz ilustrativa. La plataforma no se encuentra operativa hasta la obtencion de la licencia correspondiente.
        </p>
      </div>
    </section>
  )
}
