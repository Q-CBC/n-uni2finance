const quickLinks = [
  { label: 'Exchange', href: '#exchange' },
  { label: 'Trading', href: '#trading' },
  { label: 'Roadmap', href: '#roadmap' },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-border/30 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                <polygon
                  points="20,2 36,11 36,29 20,38 4,29 4,11"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-green-primary"
                />
                <text
                  x="20" y="24"
                  textAnchor="middle"
                  className="fill-green-primary"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="800"
                  fontSize="13"
                >
                  U2
                </text>
              </svg>
              <span className="text-base font-bold">
                <span className="text-green-primary">UNI2</span>
                <span className="text-white">Finance</span>
              </span>
            </div>
            <p className="text-xs text-gray-text leading-relaxed">
              Exchange centralizado de criptomonedas.
              Spot trading seguro, transparente y con cumplimiento regulatorio.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Exchange</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-xs text-gray-text hover:text-green-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <span className="text-xs text-gray-text/50">
                  Pendiente de licencia VA Exchange Services
                </span>
              </li>
              <li>
                <span className="text-xs text-gray-text/50">
                  Plataforma no operativa
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contacto</h4>
            <div className="space-y-2.5">
              <a
                href="https://uni2finance.com"
                className="block text-xs text-gray-text hover:text-green-primary transition-colors font-mono"
              >
                uni2finance.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-text/60">
            &copy; {new Date().getFullYear()} UNI2Finance. Todos los derechos reservados.
          </p>
          <p className="text-xs text-gray-text/40 font-mono">
            Exchange no operativo — Pendiente de licencia
          </p>
        </div>
      </div>
    </footer>
  )
}
