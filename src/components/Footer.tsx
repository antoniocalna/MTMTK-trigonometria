export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-slate-800 bg-[#faf7f2] dark:bg-[#0e1117] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-600 dark:text-slate-400">
        <p className="text-center sm:text-left">
          <a
            href="https://lamatemateca.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-stone-800 dark:text-slate-200 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] transition-colors"
          >
            La matemateca
          </a>
          . Creada por Antonio Calzadilla.
        </p>

        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] transition-colors"
          title="Licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional"
        >
          {/* Minimal crisp CC symbol SVG */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M10.8 9.8a2.5 2.5 0 1 0 0 4.4" strokeLinecap="round" />
            <path d="M15.8 9.8a2.5 2.5 0 1 0 0 4.4" strokeLinecap="round" />
          </svg>
          <span className="font-mono-math text-xs font-medium">
            Licencia CC BY-NC-SA 4.0
          </span>
        </a>
      </div>
    </footer>
  );
}
