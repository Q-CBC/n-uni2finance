export default function LicenseBanner() {
  return (
    <section className="relative py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>

            <div className="flex-1">
              <h3 className="text-base font-semibold text-amber-400 mb-1">
                Pendiente de Licencia VA Exchange Services
              </h3>
              <p className="text-sm text-gray-text leading-relaxed">
                UNI2Finance se encuentra en proceso de obtener la licencia de VA Exchange Services.
                La plataforma de trading <span className="text-white font-medium">aun no se encuentra operativa</span>.
                Todos los datos mostrados son ilustrativos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
