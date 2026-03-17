import { useState } from 'react'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Exchange', href: '#exchange' },
  { label: 'Trading', href: '#trading' },
  { label: 'Roadmap', href: '#roadmap' },
]

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2.5 group">
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
        <polygon
          points="20,2 36,11 36,29 20,38 4,29 4,11"
          stroke="currentColor"
          strokeWidth="2"
          className="text-green-primary group-hover:text-gold transition-colors duration-300"
        />
        <text
          x="20" y="24"
          textAnchor="middle"
          className="fill-green-primary group-hover:fill-gold transition-colors duration-300"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="13"
        >
          U2
        </text>
      </svg>
      <span className="text-lg font-bold tracking-wide">
        <span className="text-green-primary">UNI2</span>
        <span className="text-white">Finance</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-gray-text hover:text-green-primary transition-colors duration-200 font-medium"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 pulse-amber" />
              <span className="text-xs text-amber-400 font-mono font-medium">PRE-LAUNCH</span>
            </div>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-text hover:text-green-primary p-2"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-gray-border/50">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-sm text-gray-text hover:text-green-primary transition-colors py-1.5"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-border/50">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-amber-500/30 bg-amber-500/5 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 pulse-amber" />
                <span className="text-xs text-amber-400 font-mono font-medium">PRE-LAUNCH</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
