function Particles() {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    duration: `${6 + Math.random() * 8}s`,
    size: `${1 + Math.random() * 2}px`,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  )
}

function CandlestickChart() {
  const candles = [
    { open: 60, close: 75, high: 82, low: 55, green: true },
    { open: 75, close: 68, high: 80, low: 62, green: false },
    { open: 68, close: 80, high: 85, low: 65, green: true },
    { open: 80, close: 72, high: 84, low: 70, green: false },
    { open: 72, close: 88, high: 92, low: 70, green: true },
    { open: 88, close: 82, high: 90, low: 78, green: false },
    { open: 82, close: 95, high: 98, low: 80, green: true },
    { open: 95, close: 90, high: 97, low: 87, green: false },
    { open: 90, close: 100, high: 105, low: 88, green: true },
    { open: 100, close: 96, high: 103, low: 93, green: false },
    { open: 96, close: 110, high: 115, low: 94, green: true },
    { open: 110, close: 105, high: 112, low: 102, green: false },
    { open: 105, close: 118, high: 122, low: 103, green: true },
    { open: 118, close: 115, high: 120, low: 112, green: false },
    { open: 115, close: 125, high: 130, low: 113, green: true },
  ]

  return (
    <div className="absolute inset-0 flex items-end justify-center opacity-[0.07] pointer-events-none overflow-hidden">
      <div className="flex items-end gap-2 sm:gap-3 pb-20">
        {candles.map((c, i) => {
          const bodyTop = Math.max(c.open, c.close)
          const bodyBottom = Math.min(c.open, c.close)
          const bodyHeight = bodyTop - bodyBottom
          const wickTop = c.high - bodyTop
          const wickBottom = bodyBottom - c.low
          return (
            <div
              key={i}
              className="flex flex-col items-center candle-animate"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className={`w-[1px] ${c.green ? 'bg-green-candle' : 'bg-red-candle'}`}
                style={{ height: `${wickTop * 1.5}px` }}
              />
              <div
                className={`w-3 sm:w-4 rounded-[1px] ${c.green ? 'bg-green-candle' : 'bg-red-candle'}`}
                style={{ height: `${Math.max(bodyHeight * 1.5, 4)}px` }}
              />
              <div
                className={`w-[1px] ${c.green ? 'bg-green-candle' : 'bg-red-candle'}`}
                style={{ height: `${wickBottom * 1.5}px` }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-grid scanline overflow-hidden"
    >
      <Particles />
      <CandlestickChart />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,136,0.06)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/5 mb-8 fade-in-up fade-in-up-delay-1">
          <span className="w-2 h-2 rounded-full bg-amber-500 pulse-amber" />
          <span className="text-xs text-amber-400 font-mono font-medium tracking-wider uppercase">
            Pendiente de Licencia VA Exchange Services
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight mb-6 fade-in-up fade-in-up-delay-2">
          <span className="text-white">UNI2</span>
          <span className="text-green-primary glow-green-text">Finance</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-white/90 mb-3 font-light fade-in-up fade-in-up-delay-3">
          Centralized Exchange
        </p>
        <p className="text-base sm:text-lg text-gray-text max-w-2xl mx-auto mb-4 leading-relaxed fade-in-up fade-in-up-delay-3 font-mono">
          Spot Trading
        </p>
        <p className="text-sm text-gray-text/70 max-w-xl mx-auto mb-10 leading-relaxed fade-in-up fade-in-up-delay-4">
          Tu exchange de confianza para operar criptomonedas al contado.
          Seguridad institucional, comisiones competitivas y liquidez profunda.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-in-up fade-in-up-delay-5">
          <a
            href="#exchange"
            className="px-8 py-3.5 rounded-xl bg-green-primary text-dark font-bold text-base hover:bg-green-primary/90 transition-all duration-200 btn-shine glow-green"
          >
            Descubrir Exchange
          </a>
          <a
            href="#trading"
            className="px-8 py-3.5 rounded-xl border border-gray-border text-gray-text font-medium text-base hover:border-green-primary/40 hover:text-green-primary transition-all duration-200"
          >
            Vista del Trading
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <svg className="w-5 h-5 mx-auto text-green-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
