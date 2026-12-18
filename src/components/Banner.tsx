import { SECTIONS, type SectionId } from './Header';

interface BannerProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

export function Banner({ activeSection, onSelectSection }: BannerProps) {
  return (
    <section className="space-y-4">
      <div
        className="rounded-2xl text-white p-6 sm:p-8 shadow-sm border border-[#1c2b8c]/25 dark:border-[#6b80ff]/20 relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, rgb(28, 43, 140) 0%, rgb(35, 55, 168) 55%, rgb(17, 27, 94) 100%)',
        }}
      >
        {/* Subtle geometric unit-circle engraving on far right */}
        <svg
          className="hidden sm:block pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 w-40 h-40 text-white/10"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="80" cy="80" r="62" stroke="currentColor" strokeWidth="1.5" />
          <line x1="10" y1="80" x2="150" y2="80" stroke="currentColor" strokeWidth="1" />
          <line x1="80" y1="10" x2="80" y2="150" stroke="currentColor" strokeWidth="1" />
          <line x1="80" y1="80" x2="124" y2="36" stroke="currentColor" strokeWidth="1.5" />
          <line x1="124" y1="36" x2="124" y2="80" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M98 80 A18 18 0 0 0 92.7 67.3" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative max-w-3xl space-y-2">
          <p className="font-mono-math text-xs sm:text-[13px] tracking-wide text-indigo-100/90">
            VOL. IV · GEOMETRÍA · Actividad interactiva
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Trigonometría
          </h1>
          <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed">
            Visualiza razones sobre la circunferencia goniométrica, deduce identidades y ángulos notables, y reduce cualquier ángulo al primer cuadrante.
          </p>
        </div>
      </div>

      {/* Section Switcher Bar (clean segmented tabs for desktop & mobile) */}
      <div
        role="tablist"
        aria-label="Secciones de la actividad"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSection(sec.id)}
              className={`text-left px-4 py-3 rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] ${
                isActive
                  ? 'bg-[#1c2b8c] dark:bg-[#2a3eb1] text-white border-[#1c2b8c] dark:border-[#4b62e0] shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-800 hover:border-[#1c2b8c]/40 dark:hover:border-[#6b80ff]/40 hover:bg-stone-50 dark:hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-mono-math text-xs font-semibold ${
                    isActive ? 'text-indigo-200' : 'text-[#1c2b8c] dark:text-[#8ea1ff]'
                  }`}
                >
                  {sec.number}
                </span>
                <span className="text-sm font-semibold leading-snug truncate">
                  {sec.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
