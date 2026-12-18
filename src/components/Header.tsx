export type SectionId = 'razones' | 'relaciones' | 'notables' | 'reduccion';

export const SECTIONS: { id: SectionId; shortLabel: string; number: string; title: string }[] = [
  { id: 'razones', shortLabel: 'Razones', number: '01', title: 'Razones trigonométricas' },
  { id: 'relaciones', shortLabel: 'Relaciones', number: '02', title: 'Relaciones trigonométricas' },
  { id: 'notables', shortLabel: 'Ángulos notables', number: '03', title: 'Ángulos notables' },
  { id: 'reduccion', shortLabel: 'Reducción', number: '04', title: 'Reducción al primer cuadrante' },
];

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

export function Header({
  darkMode,
  onToggleDark,
  activeSection,
  onSelectSection,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-sm bg-[#faf7f2]/85 dark:bg-[#0e1117]/85 border-b border-stone-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Open Book Emblem + LA MATEMATECA clickable link */}
        <a
          href="https://lamatemateca.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 text-[#1c1917] dark:text-[#f3f0ea] hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] rounded-lg py-1"
          aria-label="Ir a La matemateca"
        >
          {/* Open book emblem SVG */}
          <svg
            width="28"
            height="24"
            viewBox="0 0 32 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <path
              d="M16 5.5C13.2 3.2 8.8 2.2 3.5 3.2C2.65 3.36 2 4.1 2 4.96V19.9C2 20.88 2.86 21.62 3.82 21.46C8.8 20.62 13.05 21.48 16 23.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 5.5C18.8 3.2 23.2 2.2 28.5 3.2C29.35 3.36 30 4.1 30 4.96V19.9C30 20.88 29.14 21.62 28.18 21.46C23.2 20.62 18.95 21.48 16 23.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 5.5V23.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M6.5 8.5H12M6.5 12.2H11.5M20 8.5H25.5M20.5 12.2H25.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>
          <span className="font-brand uppercase font-black tracking-tight text-lg sm:text-xl leading-none">
            LA MATEMATECA
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Apartados de trigonometría"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {SECTIONS.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1c2b8c] dark:text-[#93a5ff] font-semibold'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-100'
                }`}
              >
                {sec.shortLabel}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#1c2b8c] dark:bg-[#93a5ff] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Clickable Green & Brass Library Desk Lamp (Light / Dark Mode) */}
        <button
          type="button"
          onClick={onToggleDark}
          title={darkMode ? 'Encender la lámpara (modo claro)' : 'Apagar la lámpara (modo oscuro)'}
          aria-label={darkMode ? 'Encender la lámpara para activar modo claro' : 'Apagar la lámpara para activar modo oscuro'}
          aria-pressed={darkMode}
          className="group relative flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:bg-stone-100/90 dark:hover:bg-slate-800/90 transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c]"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            {/* Subtle warm light glow cone when lamp is ON (light mode) */}
            {!darkMode && (
              <path
                d="M11 17L6 29H30L25 17H11Z"
                fill="url(#lampGlow)"
                opacity="0.7"
              />
            )}
            {/* Brass Base */}
            <path
              d="M11.5 31C11.5 29.34 14.41 28 18 28C21.59 28 24.5 29.34 24.5 31H11.5Z"
              fill={darkMode ? '#7c6533' : '#b8892d'}
              stroke={darkMode ? '#5c4922' : '#8a6319'}
              strokeWidth="1.2"
            />
            {/* Brass Stem */}
            <path
              d="M18 16V28"
              stroke={darkMode ? '#8a723d' : '#c49635'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Brass pull chain */}
            <path
              d="M21.5 16.5V21.5"
              stroke={darkMode ? '#9c8347' : '#d4a843'}
              strokeWidth="1.2"
              strokeLinecap="round"
              className="transition-transform duration-150 group-active:translate-y-0.5"
            />
            <circle
              cx="21.5"
              cy="22.3"
              r="1.3"
              fill={darkMode ? '#9c8347' : '#d4a843'}
              className="transition-transform duration-150 group-active:translate-y-0.5"
            />
            {/* Banker's Green Glass Shade */}
            <path
              d="M9.5 16.5C10.5 10.2 13.7 7.5 18 7.5C22.3 7.5 25.5 10.2 26.5 16.5H9.5Z"
              fill={darkMode ? '#144432' : '#0f7a53'}
              stroke={darkMode ? '#0d2e22' : '#0a5237'}
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            {/* Highlight on green glass shade */}
            <path
              d="M12.5 14.5C13.2 11.4 14.9 9.7 17.2 9.4"
              stroke={darkMode ? '#2f7a5d' : '#6ee7b7'}
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity={darkMode ? '0.45' : '0.75'}
            />
            {/* Warm bulb underside */}
            <ellipse
              cx="18"
              cy="16.7"
              rx="6.2"
              ry="1.6"
              fill={darkMode ? '#1e293b' : '#fef08a'}
            />
            {/* Brass top finial */}
            <circle
              cx="18"
              cy="6.8"
              r="1.4"
              fill={darkMode ? '#8a723d' : '#c49635'}
            />
            <defs>
              <linearGradient id="lampGlow" x1="18" y1="17" x2="18" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fde047" stopOpacity="0.65" />
                <stop offset="1" stopColor="#fde047" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <span className="hidden sm:inline text-xs font-medium text-stone-600 dark:text-slate-300 whitespace-nowrap">
            {darkMode ? 'Encender luz' : 'Apagar luz'}
          </span>
        </button>
      </div>
    </header>
  );
}
