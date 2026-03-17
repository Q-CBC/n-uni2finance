const phases = [
  {
    phase: '01',
    title: 'Fundacion',
    status: 'completed' as const,
    items: [
      'Constitucion de la entidad',
      'Equipo fundador',
      'Arquitectura tecnica',
      'Diseno de la plataforma',
    ],
  },
  {
    phase: '02',
    title: 'Licencia',
    status: 'active' as const,
    items: [
      'Solicitud de licencia VA Exchange Services',
      'Cumplimiento normativo',
      'Auditorias de seguridad',
      'Documentacion regulatoria',
    ],
  },
  {
    phase: '03',
    title: 'Beta Privada',
    status: 'upcoming' as const,
    items: [
      'Acceso restringido para testers',
      'Integracion de pares principales',
      'Motor de matching en produccion',
      'Programa de bug bounty',
    ],
  },
  {
    phase: '04',
    title: 'Lanzamiento',
    status: 'upcoming' as const,
    items: [
      'Apertura publica del exchange',
      'Onboarding KYC/AML completo',
      'Pares de trading ampliados',
      'App movil',
    ],
  },
]

function StatusBadge({ status }: { status: 'completed' | 'active' | 'upcoming' }) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-green-primary/10 text-green-primary border border-green-primary/20">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Completado
      </span>
    )
  }
  if (status === 'active') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 pulse-amber" />
        En Curso
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-gray-border/30 text-gray-text border border-gray-border/50">
      Proximamente
    </span>
  )
}

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 px-4">
      <div className="section-divider mb-24" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs text-green-primary font-semibold tracking-widest uppercase font-mono">
            Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-white">
            Camino al{' '}
            <span className="text-green-primary">lanzamiento</span>
          </h2>
          <p className="text-gray-text mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Nuestro progreso hacia la apertura del exchange, paso a paso.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {phases.map((p) => (
            <div
              key={p.phase}
              className={`glass rounded-2xl p-6 card-hover group cursor-default relative overflow-hidden ${
                p.status === 'active' ? 'border-amber-500/30' : ''
              }`}
            >
              {p.status === 'active' && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
              )}

              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-black text-green-primary/20 font-mono">{p.phase}</span>
                <StatusBadge status={p.status} />
              </div>

              <h3 className="text-lg font-bold text-white mb-4">{p.title}</h3>

              <ul className="space-y-2.5">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-text">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                      p.status === 'completed' ? 'bg-green-primary' :
                      p.status === 'active' ? 'bg-amber-500' : 'bg-gray-border'
                    }`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
