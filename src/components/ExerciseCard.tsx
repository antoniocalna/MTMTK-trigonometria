import { useState, type ReactNode } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Lightbulb } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { MathInput } from './MathInput';
import { checkMathAnswer } from '../utils/mathParser';

export type Difficulty = 'basico' | 'intermedio' | 'avanzado';

export interface ExerciseItem {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  promptTex?: string;
  visual?: ReactNode;
  expected: number | 'undefined';
  expectedTex: string;
  allowUndefined?: boolean;
  hint: string;
  steps: { text: string; tex?: string }[];
}

interface ExerciseCardProps {
  title: string;
  subtitle?: string;
  exercises: ExerciseItem[];
}

const DIFFICULTY_LABELS: { id: Difficulty; label: string }[] = [
  { id: 'basico', label: 'Básico' },
  { id: 'intermedio', label: 'Intermedio' },
  { id: 'avanzado', label: 'Avanzado' },
];

export function ExerciseCard({ title, subtitle, exercises }: ExerciseCardProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('basico');
  const [indices, setIndices] = useState<Record<Difficulty, number>>({
    basico: 0,
    intermedio: 0,
    avanzado: 0,
  });
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect' | 'invalid'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState({ correct: 0, attempts: 0 });
  const [countedCurrent, setCountedCurrent] = useState(false);

  const pool = exercises.filter((ex) => ex.difficulty === difficulty);
  const currentIdx = pool.length > 0 ? indices[difficulty] % pool.length : 0;
  const current = pool[currentIdx];

  const handleDifficultyChange = (nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    setAnswer('');
    setStatus('idle');
    setShowHint(false);
    setCountedCurrent(false);
  };

  const handleCheck = () => {
    if (!current) return;
    const { isCorrect, parsed } = checkMathAnswer(answer, current.expected);
    if (!parsed.valid) {
      setStatus('invalid');
      return;
    }
    if (!countedCurrent) {
      setStats((s) => ({
        correct: s.correct + (isCorrect ? 1 : 0),
        attempts: s.attempts + 1,
      }));
      setCountedCurrent(true);
    }
    setStatus(isCorrect ? 'correct' : 'incorrect');
  };

  const handleNext = () => {
    if (pool.length === 0) return;
    setIndices((prev) => ({
      ...prev,
      [difficulty]: (prev[difficulty] + 1) % pool.length,
    }));
    setAnswer('');
    setStatus('idle');
    setShowHint(false);
    setCountedCurrent(false);
  };

  const handleResetStats = () => {
    setStats({ correct: 0, attempts: 0 });
    setAnswer('');
    setStatus('idle');
    setShowHint(false);
    setCountedCurrent(false);
  };

  if (!current) return null;

  return (
    <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm transition-colors duration-300 space-y-6">
      {/* Header row with title, difficulty segmented control, and score */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-stone-200/80 dark:border-slate-800">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-stone-600 dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Segmented difficulty selector */}
          <div
            role="group"
            aria-label="Nivel de dificultad"
            className="inline-flex items-center p-1 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200/70 dark:border-slate-700"
          >
            {DIFFICULTY_LABELS.map((item) => {
              const active = difficulty === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleDifficultyChange(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                      : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400 font-mono-math">
            <span>
              Ejercicio {currentIdx + 1}/{pool.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Aciertos: {stats.correct}/{stats.attempts}
            </span>
            {stats.attempts > 0 && (
              <button
                type="button"
                onClick={handleResetStats}
                title="Reiniciar contador"
                aria-label="Reiniciar contador de ejercicios"
                className="p-1 text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Question content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={current.visual ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-5'}>
          <div className="space-y-3">
            <p className="text-base text-stone-800 dark:text-slate-200 leading-relaxed">
              {current.prompt}
            </p>
            {current.promptTex && (
              <div className="py-3 px-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-stone-900 dark:text-slate-100">
                <MathFormula tex={current.promptTex} display />
              </div>
            )}
          </div>

          <MathInput
            id={`input-${current.id}`}
            label="Tu respuesta (admite fracciones, raíces como √3/2 o decimales):"
            value={answer}
            onChange={(val) => {
              setAnswer(val);
              if (status === 'invalid') setStatus('idle');
            }}
            onSubmit={handleCheck}
            allowUndefined={current.allowUndefined}
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCheck}
              className="px-5 py-2.5 rounded-xl bg-[#1c2b8c] hover:bg-[#141f6b] dark:bg-[#354bc4] dark:hover:bg-[#2a3eb1] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c]"
            >
              Comprobar solución
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 text-stone-700 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Siguiente ejercicio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] text-sm font-medium transition-colors cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showHint ? 'Ocultar pista' : 'Ver pista'}</span>
            </button>
          </div>

          {showHint && status === 'idle' && (
            <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-950 dark:text-amber-200">
              <span className="font-semibold">Pista: </span>
              {current.hint}
            </div>
          )}

          {status === 'invalid' && (
            <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-950 dark:text-amber-200">
              No se ha podido interpretar la expresión. Prueba con formatos como{' '}
              <span className="font-mono-math font-semibold">3/5</span>,{' '}
              <span className="font-mono-math font-semibold">-√3/2</span> o{' '}
              <span className="font-mono-math font-semibold">0,5</span>.
            </div>
          )}

          {(status === 'correct' || status === 'incorrect') && (
            <div
              className={`p-5 rounded-xl border space-y-4 ${
                status === 'correct'
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/70'
                  : 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/70'
              }`}
            >
              <div className="flex items-start gap-3">
                {status === 'correct' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p
                    className={`font-semibold text-sm ${
                      status === 'correct'
                        ? 'text-emerald-900 dark:text-emerald-200'
                        : 'text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    {status === 'correct'
                      ? 'Correcto. El valor coincide con la solución exacta.'
                      : 'No es correcto. Revisa la resolución paso a paso:'}
                  </p>
                  <p className="text-sm text-stone-700 dark:text-slate-300">
                    Solución exacta:{' '}
                    <span className="font-semibold text-stone-900 dark:text-white">
                      <MathFormula tex={current.expectedTex} />
                    </span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200/70 dark:border-slate-700/70 space-y-2.5">
                <p className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                  Resolución paso a paso
                </p>
                <ol className="space-y-2 text-sm text-stone-800 dark:text-slate-200">
                  {current.steps.map((step, i) => (
                    <li key={i} className="flex flex-col gap-1">
                      <span>
                        <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff] mr-1.5">
                          {i + 1}.
                        </span>
                        {step.text}
                      </span>
                      {step.tex && (
                        <div className="pl-5 text-stone-900 dark:text-slate-100">
                          <MathFormula tex={step.tex} />
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>

        {current.visual && (
          <div className="lg:col-span-5 flex items-center justify-center rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 p-4">
            {current.visual}
          </div>
        )}
      </div>
    </div>
  );
}
