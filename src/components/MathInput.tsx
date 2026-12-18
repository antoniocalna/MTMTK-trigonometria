import { useRef } from 'react';
import { MathFormula } from './MathFormula';
import { parseMathInput } from '../utils/mathParser';

interface MathInputProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  disabled?: boolean;
  allowUndefined?: boolean;
  label?: string;
  id?: string;
}

const SYMBOLS = [
  { label: '√', insert: '√', title: 'Insertar raíz cuadrada' },
  { label: '/', insert: '/', title: 'Insertar fracción' },
  { label: '−', insert: '-', title: 'Insertar signo menos' },
];

export function MathInput({
  value,
  onChange,
  onSubmit,
  placeholder = 'Ej: √3/2, -1/2 o 0,866',
  disabled = false,
  allowUndefined = false,
  label,
  id,
}: MathInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const insertToken = (token: string) => {
    if (disabled) return;
    if (token === 'No existe') {
      onChange('No existe');
      inputRef.current?.focus();
      return;
    }
    const el = inputRef.current;
    if (!el) {
      onChange(value + token);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const updated = value.slice(0, start) + token + value.slice(end);
    onChange(updated);
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + token.length;
      el.setSelectionRange(caret, caret);
    });
  };

  const parsed = value.trim() ? parseMathInput(value) : null;

  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-stone-700 dark:text-slate-300"
        >
          {label}
        </label>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <input
            ref={inputRef}
            id={id}
            type="text"
            value={value}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && onSubmit) {
                e.preventDefault();
                onSubmit();
              }
            }}
            placeholder={placeholder}
            autoComplete="off"
            className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm font-mono-math text-stone-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1c2b8c]/40 dark:focus:ring-[#6b80ff]/50 focus:border-[#1c2b8c] dark:focus:border-[#6b80ff] transition-colors disabled:opacity-60"
          />
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Símbolos matemáticos">
          {SYMBOLS.map((sym) => (
            <button
              key={sym.label}
              type="button"
              disabled={disabled}
              title={sym.title}
              onClick={() => insertToken(sym.insert)}
              className="min-w-[38px] h-[40px] px-2.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-100 dark:hover:bg-slate-800 text-stone-800 dark:text-slate-200 font-mono-math text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              {sym.label}
            </button>
          ))}
          {allowUndefined && (
            <button
              type="button"
              disabled={disabled}
              title="Indicar que la razón no existe"
              onClick={() => insertToken('No existe')}
              className="h-[40px] px-3 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-100 dark:hover:bg-slate-800 text-stone-700 dark:text-slate-300 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50"
            >
              No existe
            </button>
          )}
        </div>
      </div>
      {parsed && (
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400 min-h-[24px]">
          <span>Lectura matemática:</span>
          {parsed.valid && parsed.previewTex ? (
            <span className="text-stone-800 dark:text-slate-200 font-medium">
              <MathFormula tex={parsed.previewTex} />
            </span>
          ) : (
            <span className="text-amber-700 dark:text-amber-400">
              Revisa la escritura (usa formato como √3/2 o -1/2)
            </span>
          )}
        </div>
      )}
    </div>
  );
}
