const tickers = [
  { symbol: 'BTC/USDT', price: '—', change: '—' },
  { symbol: 'ETH/USDT', price: '—', change: '—' },
  { symbol: 'SOL/USDT', price: '—', change: '—' },
  { symbol: 'XRP/USDT', price: '—', change: '—' },
  { symbol: 'ADA/USDT', price: '—', change: '—' },
  { symbol: 'AVAX/USDT', price: '—', change: '—' },
  { symbol: 'DOT/USDT', price: '—', change: '—' },
  { symbol: 'MATIC/USDT', price: '—', change: '—' },
  { symbol: 'LINK/USDT', price: '—', change: '—' },
  { symbol: 'UNI/USDT', price: '—', change: '—' },
]

function TickerItem({ symbol, price, change }: { symbol: string; price: string; change: string }) {
  return (
    <div className="flex items-center gap-4 px-6 shrink-0">
      <span className="text-xs font-mono font-bold text-white/80">{symbol}</span>
      <span className="text-xs font-mono text-gray-text">{price}</span>
      <span className="text-xs font-mono text-gray-text/50">{change}</span>
    </div>
  )
}

export default function TickerTape() {
  return (
    <div className="relative overflow-hidden border-y border-gray-border/30 bg-dark-light/50 py-2.5">
      <div className="ticker-tape flex whitespace-nowrap">
        {[...tickers, ...tickers].map((t, i) => (
          <TickerItem key={i} {...t} />
        ))}
      </div>
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-dark to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-dark to-transparent pointer-events-none" />
    </div>
  )
}
