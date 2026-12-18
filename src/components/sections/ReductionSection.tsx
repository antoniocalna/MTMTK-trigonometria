import { useState } from 'react';
import { RotateCcw, CheckCircle2, XCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import { type Difficulty } from '../ExerciseCard';
import {
  DEG_TO_RAD,
  formatDecimal,
  getExactTrigTex,
  normalizeAngle,
} from '../../utils/mathParser';

type ReductionMode = 'quadrants' | 'negative' | 'over360';
type TrigFn = 'sin' | 'cos' | 'tan';

interface ReductionExerciseItem {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  promptTex: string;
  sourceFn: TrigFn;
  sourceDeg: number;
  expectedSign: '+' | '-';
  expectedFn: TrigFn;
  expectedAngle: number;
  expectedTex: string;
  hint: string;
  steps: { text: string; tex?: string }[];
}

const REDUCTION_EXERCISES: ReductionExerciseItem[] = [
  {
    id: 'red-b1',
    difficulty: 'basico',
    prompt: 'Expresa sen 150° en función de una razón trigonométrica de un ángulo del primer cuadrante.',
    promptTex: '\\sin 150^\\circ = \\text{?}',
    sourceFn: 'sin',
    sourceDeg: 150,
    expectedSign: '+',
    expectedFn: 'sin',
    expectedAngle: 30,
    expectedTex: '\\sin 30^\\circ',
    hint: '150° está en el II cuadrante: es suplementario de 30° (180° − 30°). En el II cuadrante el seno es positivo.',
    steps: [
      { text: 'Ubicamos 150° en el II cuadrante y expresamos respecto a 180°:', tex: '150^\\circ = 180^\\circ - 30^\\circ' },
      { text: 'En el II cuadrante el seno conserva el signo positivo:', tex: '\\sin 150^\\circ = +\\sin 30^\\circ' },
    ],
  },
  {
    id: 'red-b2',
    difficulty: 'basico',
    prompt: 'Expresa cos 225° en función de una razón trigonométrica del primer cuadrante.',
    promptTex: '\\cos 225^\\circ = \\text{?}',
    sourceFn: 'cos',
    sourceDeg: 225,
    expectedSign: '-',
    expectedFn: 'cos',
    expectedAngle: 45,
    expectedTex: '-\\cos 45^\\circ',
    hint: '225° = 180° + 45° pertenece al III cuadrante, donde el coseno es negativo.',
    steps: [
      { text: 'Identificamos 225° en el III cuadrante:', tex: '225^\\circ = 180^\\circ + 45^\\circ' },
      { text: 'Como el coseno es negativo en el III cuadrante:', tex: '\\cos 225^\\circ = -\\cos 45^\\circ' },
    ],
  },
  {
    id: 'red-b3',
    difficulty: 'basico',
    prompt: 'Expresa tan 310° en función de una razón trigonométrica del primer cuadrante.',
    promptTex: '\\tan 310^\\circ = \\text{?}',
    sourceFn: 'tan',
    sourceDeg: 310,
    expectedSign: '-',
    expectedFn: 'tan',
    expectedAngle: 50,
    expectedTex: '-\\tan 50^\\circ',
    hint: '310° = 360° − 50° pertenece al IV cuadrante, donde la tangente es negativa.',
    steps: [
      { text: 'Ubicamos 310° en el IV cuadrante respecto a 360°:', tex: '310^\\circ = 360^\\circ - 50^\\circ' },
      { text: 'En el IV cuadrante la tangente es negativa:', tex: '\\tan 310^\\circ = -\\tan 50^\\circ' },
    ],
  },
  {
    id: 'red-b4',
    difficulty: 'basico',
    prompt: 'Expresa cos 140° en función de una razón trigonométrica del primer cuadrante.',
    promptTex: '\\cos 140^\\circ = \\text{?}',
    sourceFn: 'cos',
    sourceDeg: 140,
    expectedSign: '-',
    expectedFn: 'cos',
    expectedAngle: 40,
    expectedTex: '-\\cos 40^\\circ',
    hint: '140° = 180° − 40° está en el II cuadrante, donde el coseno es negativo.',
    steps: [
      { text: 'Escribimos 140° como ángulo del II cuadrante:', tex: '140^\\circ = 180^\\circ - 40^\\circ' },
      { text: 'El coseno en el II cuadrante lleva signo negativo:', tex: '\\cos 140^\\circ = -\\cos 40^\\circ' },
    ],
  },
  {
    id: 'red-m1',
    difficulty: 'intermedio',
    prompt: 'Expresa el ángulo negativo sen(−60°) en función de una razón del primer cuadrante.',
    promptTex: '\\sin(-60^\\circ) = \\text{?}',
    sourceFn: 'sin',
    sourceDeg: -60,
    expectedSign: '-',
    expectedFn: 'sin',
    expectedAngle: 60,
    expectedTex: '-\\sin 60^\\circ',
    hint: 'Para ángulos opuestos se cumple sen(−α) = −sen α.',
    steps: [
      { text: 'Un ángulo negativo gira en sentido horario y es simétrico respecto al eje X:', tex: '\\sin(-\\alpha) = -\\sin\\alpha' },
      { text: 'Aplicamos directamente con α = 60°:', tex: '\\sin(-60^\\circ) = -\\sin 60^\\circ' },
    ],
  },
  {
    id: 'red-m2',
    difficulty: 'intermedio',
    prompt: 'Expresa cos(−135°) en función de una razón trigonométrica del primer cuadrante.',
    promptTex: '\\cos(-135^\\circ) = \\text{?}',
    sourceFn: 'cos',
    sourceDeg: -135,
    expectedSign: '-',
    expectedFn: 'cos',
    expectedAngle: 45,
    expectedTex: '-\\cos 45^\\circ',
    hint: 'Primero usa cos(−α) = cos α para pasar a cos 135°, y luego reduce 135° al I cuadrante.',
    steps: [
      { text: 'El coseno es una función par (simétrica respecto al eje X):', tex: '\\cos(-135^\\circ) = \\cos 135^\\circ' },
      { text: 'Reducimos 135° = 180° − 45° (II cuadrante, coseno negativo):', tex: '\\cos 135^\\circ = -\\cos 45^\\circ' },
    ],
  },
  {
    id: 'red-m3',
    difficulty: 'intermedio',
    prompt: 'Elimina las vueltas completas y expresa tan 410° en función del primer cuadrante.',
    promptTex: '\\tan 410^\\circ = \\text{?}',
    sourceFn: 'tan',
    sourceDeg: 410,
    expectedSign: '+',
    expectedFn: 'tan',
    expectedAngle: 50,
    expectedTex: '\\tan 50^\\circ',
    hint: 'Resta 360° a 410° para hallar el ángulo equivalente en la primera vuelta.',
    steps: [
      { text: 'Dividimos 410° entre 360° para quitar una vuelta completa:', tex: '410^\\circ = 1\\cdot 360^\\circ + 50^\\circ' },
      { text: 'Como 50° ya pertenece al I cuadrante:', tex: '\\tan 410^\\circ = \\tan 50^\\circ' },
    ],
  },
  {
    id: 'red-m4',
    difficulty: 'intermedio',
    prompt: 'Reduce sen 520° a una razón trigonométrica del primer cuadrante.',
    promptTex: '\\sin 520^\\circ = \\text{?}',
    sourceFn: 'sin',
    sourceDeg: 520,
    expectedSign: '+',
    expectedFn: 'sin',
    expectedAngle: 20,
    expectedTex: '\\sin 20^\\circ',
    hint: 'Resta 360° a 520° para obtener 160°, y luego reduce 160° = 180° − 20°.',
    steps: [
      { text: 'Quitamos una vuelta completa de 360°:', tex: '520^\\circ = 1\\cdot 360^\\circ + 160^\\circ \\implies \\sin 520^\\circ = \\sin 160^\\circ' },
      { text: 'Reducimos 160° = 180° − 20° (II cuadrante, seno positivo):', tex: '\\sin 160^\\circ = +\\sin 20^\\circ' },
    ],
  },
  {
    id: 'red-a1',
    difficulty: 'avanzado',
    prompt: 'Reduce sen 840° a una razón trigonométrica del primer cuadrante.',
    promptTex: '\\sin 840^\\circ = \\text{?}',
    sourceFn: 'sin',
    sourceDeg: 840,
    expectedSign: '+',
    expectedFn: 'sin',
    expectedAngle: 60,
    expectedTex: '\\sin 60^\\circ',
    hint: 'Divide 840° entre 360°: 840° = 2·360° + 120°. Luego reduce 120° al primer cuadrante.',
    steps: [
      { text: 'Quitamos dos vueltas completas (2 · 360° = 720°):', tex: '840^\\circ = 2\\cdot 360^\\circ + 120^\\circ \\implies \\sin 840^\\circ = \\sin 120^\\circ' },
      { text: 'Reducimos 120° = 180° − 60° (II cuadrante, seno positivo):', tex: '\\sin 120^\\circ = +\\sin 60^\\circ' },
    ],
  },
  {
    id: 'red-a2',
    difficulty: 'avanzado',
    prompt: 'Expresa cos(−780°) en función de una razón trigonométrica del primer cuadrante.',
    promptTex: '\\cos(-780^\\circ) = \\text{?}',
    sourceFn: 'cos',
    sourceDeg: -780,
    expectedSign: '+',
    expectedFn: 'cos',
    expectedAngle: 60,
    expectedTex: '\\cos 60^\\circ',
    hint: 'Usa cos(−780°) = cos 780° y resta 2 · 360° = 720°.',
    steps: [
      { text: 'Eliminamos el signo negativo gracias a cos(−α) = cos α:', tex: '\\cos(-780^\\circ) = \\cos 780^\\circ' },
      { text: 'Restamos 2 vueltas completas (720°):', tex: '780^\\circ = 2\\cdot 360^\\circ + 60^\\circ \\implies \\cos 780^\\circ = \\cos 60^\\circ' },
    ],
  },
  {
    id: 'red-a3',
    difficulty: 'avanzado',
    prompt: 'Reduce tan 1135° a una razón trigonométrica del primer cuadrante.',
    promptTex: '\\tan 1135^\\circ = \\text{?}',
    sourceFn: 'tan',
    sourceDeg: 1135,
    expectedSign: '+',
    expectedFn: 'tan',
    expectedAngle: 55,
    expectedTex: '\\tan 55^\\circ',
    hint: 'Divide 1135° entre 360°: 3 · 360° = 1080°. ¿Cuál es el resto?',
    steps: [
      { text: 'Separamos las 3 vueltas completas (3 · 360° = 1080°):', tex: '1135^\\circ = 3\\cdot 360^\\circ + 55^\\circ' },
      { text: 'El resto 55° ya pertenece al I cuadrante:', tex: '\\tan 1135^\\circ = \\tan 55^\\circ' },
    ],
  },
  {
    id: 'red-a4',
    difficulty: 'avanzado',
    prompt: 'Expresa sen(−950°) en función de una razón trigonométrica del primer cuadrante.',
    promptTex: '\\sin(-950^\\circ) = \\text{?}',
    sourceFn: 'sin',
    sourceDeg: -950,
    expectedSign: '+',
    expectedFn: 'sin',
    expectedAngle: 50,
    expectedTex: '\\sin 50^\\circ',
    hint: 'Aplica sen(−950°) = −sen 950°, resta 720° para llegar a 230° (III cuadrante) y cuida el doble signo menos.',
    steps: [
      { text: 'Sacamos el signo negativo del seno:', tex: '\\sin(-950^\\circ) = -\\sin 950^\\circ' },
      { text: 'Quitamos 2 vueltas completas (720°):', tex: '950^\\circ = 2\\cdot 360^\\circ + 230^\\circ \\implies -\\sin 950^\\circ = -\\sin 230^\\circ' },
      { text: 'Reducimos 230° = 180° + 50° (III cuadrante, seno negativo):', tex: '-\\sin 230^\\circ = -(-\\sin 50^\\circ) = +\\sin 50^\\circ' },
    ],
  },
];

function evalTrigDeg(fn: TrigFn, deg: number): number {
  const r = deg * DEG_TO_RAD;
  if (fn === 'sin') return Math.sin(r);
  if (fn === 'cos') return Math.cos(r);
  return Math.tan(r);
}

const DIFFICULTY_LABELS: { id: Difficulty; label: string }[] = [
  { id: 'basico', label: 'Básico' },
  { id: 'intermedio', label: 'Intermedio' },
  { id: 'avanzado', label: 'Avanzado' },
];

function ReductionExerciseCard() {
  const [difficulty, setDifficulty] = useState<Difficulty>('basico');
  const [indices, setIndices] = useState<Record<Difficulty, number>>({
    basico: 0,
    intermedio: 0,
    avanzado: 0,
  });
  const [sign, setSign] = useState<'+' | '-'>('+');
  const [fn, setFn] = useState<TrigFn>('sin');
  const [angleText, setAngleText] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect' | 'wrongSign' | 'invalid'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState({ correct: 0, attempts: 0 });
  const [countedCurrent, setCountedCurrent] = useState(false);

  const pool = REDUCTION_EXERCISES.filter((ex) => ex.difficulty === difficulty);
  const currentIdx = pool.length > 0 ? indices[difficulty] % pool.length : 0;
  const current = pool[currentIdx];

  const resetInputs = () => {
    setSign('+');
    setAngleText('');
    setStatus('idle');
    setShowHint(false);
    setCountedCurrent(false);
  };

  const handleDifficultyChange = (nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    const nextPool = REDUCTION_EXERCISES.filter((ex) => ex.difficulty === nextDiff);
    const nextEx = nextPool[indices[nextDiff] % nextPool.length];
    if (nextEx) setFn(nextEx.sourceFn);
    resetInputs();
  };

  const handleCheck = () => {
    if (!current) return;
    const cleaned = angleText.trim().replace(',', '.').replace(/°/g, '');
    const parsedDeg = Number(cleaned);
    if (!cleaned || !Number.isFinite(parsedDeg) || parsedDeg < 0 || parsedDeg > 90) {
      setStatus('invalid');
      return;
    }

    const userVal = (sign === '+' ? 1 : -1) * evalTrigDeg(fn, parsedDeg);
    const targetVal = evalTrigDeg(current.sourceFn, current.sourceDeg);
    const isExactMatch =
      Number.isFinite(userVal) &&
      Number.isFinite(targetVal) &&
      Math.abs(userVal - targetVal) < 1e-5;
    const isOppositeSign =
      !isExactMatch &&
      Number.isFinite(userVal) &&
      Number.isFinite(targetVal) &&
      Math.abs(userVal + targetVal) < 1e-5;

    if (!countedCurrent) {
      setStats((s) => ({
        correct: s.correct + (isExactMatch ? 1 : 0),
        attempts: s.attempts + 1,
      }));
      setCountedCurrent(true);
    }
    setStatus(isExactMatch ? 'correct' : isOppositeSign ? 'wrongSign' : 'incorrect');
  };

  const handleNext = () => {
    const nextIndex = (indices[difficulty] + 1) % pool.length;
    setIndices((prev) => ({
      ...prev,
      [difficulty]: nextIndex,
    }));
    const nextEx = pool[nextIndex];
    if (nextEx) setFn(nextEx.sourceFn);
    resetInputs();
  };

  const handleResetStats = () => {
    setStats({ correct: 0, attempts: 0 });
    resetInputs();
  };

  if (!current) return null;

  const fnTex = fn === 'sin' ? '\\sin' : fn === 'cos' ? '\\cos' : '\\tan';
  const cleanedAnglePreview = angleText.trim().replace(/°/g, '');
  const previewTex = `${sign === '-' ? '-' : '+'}${fnTex}\\,${cleanedAnglePreview || '\\alpha'}^\\circ`;

  return (
    <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm transition-colors duration-300 space-y-6">
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-stone-200/80 dark:border-slate-800">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 dark:text-slate-100">
            Practica: Reducción al primer cuadrante
          </h3>
          <p className="text-sm text-stone-600 dark:text-slate-400 mt-1">
            Expresa cada razón en función de una razón trigonométrica de un ángulo del primer cuadrante (0°–90°).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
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

      {/* Question and first-quadrant expression builder */}
      <div className="space-y-5">
        <div className="space-y-3">
          <p className="text-base text-stone-800 dark:text-slate-200 leading-relaxed">
            {current.prompt}
          </p>
          <div className="py-3 px-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-stone-900 dark:text-slate-100">
            <MathFormula tex={current.promptTex} display />
          </div>
        </div>

        <div className="space-y-2.5">
          <label
            htmlFor="reduction-angle-input"
            className="block text-sm font-medium text-stone-700 dark:text-slate-300"
          >
            Tu respuesta (elige signo, razón trigonométrica y ángulo del primer cuadrante entre 0° y 90°):
          </label>

          <div className="flex flex-wrap items-center gap-3">
            {/* Sign toggle */}
            <div
              role="group"
              aria-label="Signo"
              className="inline-flex p-1 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700"
            >
              {(['+', '-'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSign(s);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  className={`w-10 h-9 rounded-lg font-mono-math text-base font-bold transition-colors cursor-pointer ${
                    sign === s
                      ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                      : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {s === '-' ? '−' : '+'}
                </button>
              ))}
            </div>

            {/* Trig function toggle */}
            <div
              role="group"
              aria-label="Razón trigonométrica"
              className="inline-flex p-1 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700"
            >
              {(
                [
                  { id: 'sin', label: 'sen' },
                  { id: 'cos', label: 'cos' },
                  { id: 'tan', label: 'tan' },
                ] as { id: TrigFn; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFn(item.id);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  className={`px-3.5 h-9 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    fn === item.id
                      ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                      : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Acute angle input */}
            <div className="relative w-32">
              <input
                id="reduction-angle-input"
                type="number"
                min={0}
                max={90}
                step={1}
                value={angleText}
                onChange={(e) => {
                  setAngleText(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleCheck();
                  }
                }}
                placeholder="Ej: 30"
                className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-3.5 pr-8 py-2.5 text-sm font-mono-math text-stone-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1c2b8c]/40 dark:focus:ring-[#6b80ff]/50"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono-math text-sm text-stone-500 dark:text-slate-400">
                °
              </span>
            </div>

            {/* Live KaTeX expression preview */}
            <div className="px-3.5 py-2 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-sm text-stone-800 dark:text-slate-200">
              <span className="text-xs text-stone-500 dark:text-slate-400 mr-2">Expresión:</span>
              <MathFormula tex={previewTex} />
            </div>
          </div>
        </div>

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
            Introduce un ángulo del primer cuadrante comprendido entre <span className="font-mono-math font-semibold">0°</span> y <span className="font-mono-math font-semibold">90°</span>.
          </div>
        )}

        {(status === 'correct' || status === 'incorrect' || status === 'wrongSign') && (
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
                    ? 'Correcto. Has reducido la razón al primer cuadrante con exactitud.'
                    : status === 'wrongSign'
                    ? 'El ángulo del primer cuadrante es correcto, pero el signo no corresponde a ese cuadrante. Revisa la resolución:'
                    : 'No es correcto. Revisa la resolución paso a paso:'}
                </p>
                <p className="text-sm text-stone-700 dark:text-slate-300">
                  Reducción al primer cuadrante:{' '}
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
    </div>
  );
}

function computeReductionDetails(rawDeg: number) {
  const turns = rawDeg >= 0 ? Math.floor(rawDeg / 360) : Math.ceil(rawDeg / 360);
  const norm = normalizeAngle(rawDeg);

  let refAngle = norm;
  let quadrant: 1 | 2 | 3 | 4 = 1;
  let relationLabel = '';
  let sinSign: '+' | '-' = '+';
  let cosSign: '+' | '-' = '+';
  let tanSign: '+' | '-' = '+';
  let symmetryAxis: 'none' | 'y' | 'origin' | 'x' = 'none';

  if (norm <= 90) {
    quadrant = 1;
    refAngle = norm;
    relationLabel = `${norm}^\\circ \\in \\text{I C}`;
    symmetryAxis = 'none';
  } else if (norm <= 180) {
    quadrant = 2;
    refAngle = 180 - norm;
    relationLabel = `${norm}^\\circ = 180^\\circ - ${refAngle}^\\circ`;
    sinSign = '+';
    cosSign = '-';
    tanSign = '-';
    symmetryAxis = 'y';
  } else if (norm <= 270) {
    quadrant = 3;
    refAngle = norm - 180;
    relationLabel = `${norm}^\\circ = 180^\\circ + ${refAngle}^\\circ`;
    sinSign = '-';
    cosSign = '-';
    tanSign = '+';
    symmetryAxis = 'origin';
  } else {
    quadrant = 4;
    refAngle = 360 - norm;
    relationLabel = `${norm}^\\circ = 360^\\circ - ${refAngle}^\\circ`;
    sinSign = '-';
    cosSign = '+';
    tanSign = '-';
    symmetryAxis = 'x';
  }

  return {
    turns,
    norm,
    refAngle,
    quadrant,
    relationLabel,
    sinSign,
    cosSign,
    tanSign,
    symmetryAxis,
  };
}

/** Build a smooth SVG path for a spiral arc when |angle| > 360 or negative */
function buildAngleArcPath(cx: number, cy: number, deg: number): string {
  if (Math.abs(deg) < 1) return '';
  const steps = Math.max(24, Math.min(180, Math.ceil(Math.abs(deg) / 6)));
  const startR = 20;
  const endR = Math.abs(deg) > 360 ? 48 : 30;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const currentDeg = deg * t;
    const r = startR + (endR - startR) * t;
    const rad = currentDeg * DEG_TO_RAD;
    const x = cx + r * Math.cos(rad);
    const y = cy - r * Math.sin(rad);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function ReductionSection() {
  const [mode, setMode] = useState<ReductionMode>('quadrants');
  const [angle, setAngle] = useState<number>(150);

  const handleModeChange = (next: ReductionMode) => {
    setMode(next);
    if (next === 'quadrants') setAngle(150);
    else if (next === 'negative') setAngle(-60);
    else setAngle(750);
  };

  const info = computeReductionDetails(angle);
  const rad = angle * DEG_TO_RAD;
  const refRad = info.refAngle * DEG_TO_RAD;

  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanUndefined = Math.abs(cosVal) < 1e-6;
  const tanVal = tanUndefined ? NaN : sinVal / cosVal;

  const exactSin = getExactTrigTex('sin', angle);
  const exactCos = getExactTrigTex('cos', angle);
  const exactTan = getExactTrigTex('tan', angle);

  // Unit circle geometry
  const CX = 190;
  const CY = 160;
  const R = 112;
  const px = CX + R * Math.cos(rad);
  const py = CY - R * Math.sin(rad);
  const rx = CX + R * Math.cos(refRad);
  const ry = CY - R * Math.sin(refRad);

  const spiralPath = buildAngleArcPath(CX, CY, angle);

  const presets =
    mode === 'quadrants'
      ? [120, 135, 150, 210, 225, 240, 300, 315, 330]
      : mode === 'negative'
      ? [-30, -45, -60, -120, -135, -150, -210, -300, -315]
      : [390, 405, 420, 510, 600, 750, 840, 1020, 1125];

  const sliderBounds =
    mode === 'quadrants'
      ? { min: 90, max: 360, step: 5 }
      : mode === 'negative'
      ? { min: -360, max: 0, step: 5 }
      : { min: 360, max: 1440, step: 15 };

  // Build concise reduction chain in LaTeX
  const absAngle = Math.abs(angle);
  const reductionHeaderTex =
    mode === 'over360'
      ? `${angle}^\\circ = ${info.turns}\\cdot 360^\\circ + ${info.norm}^\\circ${
          info.quadrant !== 1 ? `\\quad\\longrightarrow\\quad ${info.relationLabel}` : ''
        }`
      : mode === 'negative'
      ? `${angle}^\\circ \\equiv ${info.norm}^\\circ\\quad (${absAngle <= 90 ? `\\text{opuesto de } ${absAngle}^\\circ` : info.relationLabel})`
      : info.relationLabel;

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="space-y-2">
        <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#93a5ff] font-medium">
          Apartado 04 · Simetrías en la circunferencia goniométrica
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-slate-100">
          Reducción al primer cuadrante
        </h2>
        <p className="text-stone-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Cualquier ángulo —esté en otro cuadrante, sea negativo o supere los 360°— tiene exactamente las mismas longitudes de seno y coseno que un ángulo agudo <MathFormula tex="\alpha" /> del primer cuadrante; únicamente cambian sus signos según la simetría.
        </p>
      </div>

      {/* Main Interactive Reduction Laboratory */}
      <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.10] p-5 sm:p-8 shadow-sm transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Interactive Unit Circle with Symmetry & Reference Angle */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
              <svg
                viewBox="0 0 380 320"
                className="w-full h-auto select-none"
                role="img"
                aria-label={`Reducción al primer cuadrante del ángulo ${angle} grados`}
              >
                {/* Axes */}
                <line x1="25" y1={CY} x2="355" y2={CY} className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.4" />
                <line x1={CX} y1="18" x2={CX} y2="302" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.4" />

                {/* Unit circle */}
                <circle
                  cx={CX}
                  cy={CY}
                  r={R}
                  fill="none"
                  className="stroke-stone-300 dark:stroke-slate-700"
                  strokeWidth="2"
                />

                {/* Quadrant watermarks */}
                <g className="fill-stone-400/70 dark:fill-slate-600 text-[11px] font-mono-math font-semibold">
                  <text x={CX + 70} y={CY - 82}>I (+, +)</text>
                  <text x={CX - 115} y={CY - 82}>II (−, +)</text>
                  <text x={CX - 118} y={CY + 94}>III (−, −)</text>
                  <text x={CX + 66} y={CY + 94}>IV (+, −)</text>
                </g>

                {/* Reference Angle Triangle in Quadrant I (ghost/dashed) */}
                {info.quadrant !== 1 && (
                  <g opacity="0.68">
                    <polygon
                      points={`${CX},${CY} ${rx},${CY} ${rx},${ry}`}
                      className="fill-stone-400/15 dark:fill-slate-500/20"
                    />
                    <line
                      x1={CX}
                      y1={CY}
                      x2={rx}
                      y2={ry}
                      className="stroke-stone-500 dark:stroke-slate-400"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                    />
                    <line
                      x1={rx}
                      y1={CY}
                      x2={rx}
                      y2={ry}
                      className="stroke-rose-500/70 dark:stroke-rose-400/70"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1={CX}
                      y1={CY}
                      x2={rx}
                      y2={CY}
                      className="stroke-[#1c2b8c]/60 dark:stroke-[#8ea1ff]/60"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <circle cx={rx} cy={ry} r="4" className="fill-stone-500 dark:fill-slate-400" />
                    <text
                      x={rx + 8}
                      y={ry - 6}
                      className="fill-stone-600 dark:fill-slate-300 text-[11px] font-mono-math font-semibold"
                    >
                      α = {info.refAngle}°
                    </text>

                    {/* Symmetry connecting dashed line between P(θ) and P(α) */}
                    <line
                      x1={px}
                      y1={py}
                      x2={rx}
                      y2={ry}
                      className="stroke-amber-600/60 dark:stroke-amber-400/60"
                      strokeWidth="1.4"
                      strokeDasharray="3 4"
                    />
                  </g>
                )}

                {/* Spiral or clockwise angle arc */}
                {spiralPath && (
                  <path
                    d={spiralPath}
                    fill="none"
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}

                {/* Target Angle Triangle */}
                <polygon
                  points={`${CX},${CY} ${px},${CY} ${px},${py}`}
                  className="fill-[#1c2b8c]/10 dark:fill-[#6b80ff]/16"
                />
                {/* Target Cosine */}
                <line
                  x1={CX}
                  y1={CY}
                  x2={px}
                  y2={CY}
                  className="stroke-[#1c2b8c] dark:stroke-[#6b80ff]"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                {/* Target Sine */}
                <line
                  x1={px}
                  y1={CY}
                  x2={px}
                  y2={py}
                  className="stroke-rose-700 dark:stroke-rose-400"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                {/* Target Radius */}
                <line
                  x1={CX}
                  y1={CY}
                  x2={px}
                  y2={py}
                  className="stroke-stone-900 dark:stroke-slate-100"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Target Point P */}
                <circle
                  cx={px}
                  cy={py}
                  r="5.5"
                  className="fill-[#1c2b8c] dark:fill-[#8ea1ff] stroke-white dark:stroke-slate-900"
                  strokeWidth="2"
                />
                <text
                  x={px + (Math.cos(rad) >= 0 ? 10 : -10)}
                  y={py + (Math.sin(rad) >= 0 ? -8 : 16)}
                  textAnchor={Math.cos(rad) >= 0 ? 'start' : 'end'}
                  className="fill-[#1c2b8c] dark:fill-[#93a5ff] text-[12px] font-mono-math font-semibold"
                >
                  {angle}°
                </text>

                {/* Top-left legend */}
                <text x="14" y="22" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                  {info.symmetryAxis === 'y' && 'Simetría respecto al eje Y'}
                  {info.symmetryAxis === 'origin' && 'Simetría respecto al origen O'}
                  {info.symmetryAxis === 'x' && 'Simetría respecto al eje X'}
                  {info.symmetryAxis === 'none' && 'Ya está en el I cuadrante'}
                </text>
              </svg>
            </div>

            {/* 3 Live Reduced Ratio Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                  Seno reducido
                </p>
                <div className="text-sm text-stone-900 dark:text-slate-100 mt-1">
                  <MathFormula
                    tex={`\\sin(${angle}^\\circ) = ${info.sinSign === '-' ? '-' : ''}\\sin ${info.refAngle}^\\circ`}
                  />
                </div>
                <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-1">
                  {exactSin ? <MathFormula tex={`= ${exactSin}`} /> : `≈ ${formatDecimal(sinVal, 4)}`}
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                <p className="text-xs font-semibold text-[#1c2b8c] dark:text-[#8ea1ff]">
                  Coseno reducido
                </p>
                <div className="text-sm text-stone-900 dark:text-slate-100 mt-1">
                  <MathFormula
                    tex={`\\cos(${angle}^\\circ) = ${info.cosSign === '-' ? '-' : ''}\\cos ${info.refAngle}^\\circ`}
                  />
                </div>
                <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-1">
                  {exactCos ? <MathFormula tex={`= ${exactCos}`} /> : `≈ ${formatDecimal(cosVal, 4)}`}
                </p>
              </div>

              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Tangente reducida
                </p>
                <div className="text-sm text-stone-900 dark:text-slate-100 mt-1">
                  <MathFormula
                    tex={`\\tan(${angle}^\\circ) = ${info.tanSign === '-' ? '-' : ''}\\tan ${info.refAngle}^\\circ`}
                  />
                </div>
                <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-1">
                  {exactTan ? (
                    <MathFormula tex={`= ${exactTan}`} />
                  ) : tanUndefined ? (
                    'No existe'
                  ) : (
                    `≈ ${formatDecimal(tanVal, 4)}`
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Controls Panel */}
          <div className="lg:col-span-5 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
                Tipo de ángulo a reducir
              </h3>
              <button
                type="button"
                onClick={() => handleModeChange(mode)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            {/* Mode selector */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800">
              {(
                [
                  { id: 'quadrants', label: 'Cuad. II–IV' },
                  { id: 'negative', label: 'Negativos' },
                  { id: 'over360', label: '> 360°' },
                ] as { id: ReductionMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeChange(m.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    mode === m.id
                      ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                      : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Angle slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="red-angle-slider" className="font-medium text-stone-700 dark:text-slate-300">
                  Ángulo θ
                </label>
                <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">
                  {angle}° (ref. α = {info.refAngle}°)
                </span>
              </div>
              <input
                id="red-angle-slider"
                type="range"
                min={sliderBounds.min}
                max={sliderBounds.max}
                step={sliderBounds.step}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full trig-slider cursor-pointer"
              />
            </div>

            {/* Notable quick buttons */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                Ejemplos rápidos
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {presets.map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => setAngle(deg)}
                    className={`py-1.5 rounded-lg text-xs font-mono-math font-medium border transition-colors cursor-pointer ${
                      angle === deg
                        ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white border-[#1c2b8c]'
                        : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            </div>

            {/* Live Reduction Formula Card */}
            <div className="p-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 space-y-2">
              <p className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                Descomposición instantánea
              </p>
              <div className="text-stone-900 dark:text-slate-100">
                <MathFormula tex={reductionHeaderTex} display />
              </div>
              {mode === 'over360' && (
                <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                  Al dar <strong>{info.turns}</strong> {info.turns === 1 ? 'vuelta completa' : 'vueltas completas'} de 360°, el punto vuelve al mismo lugar de la circunferencia que <strong>{info.norm}°</strong>.
                </p>
              )}
              {mode === 'negative' && (
                <p className="text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                  Un ángulo negativo gira en sentido horario: cambia el signo del seno y la tangente, pero mantiene intacto el coseno (<MathFormula tex="\cos(-\theta) = \cos\theta" />).
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Rules Reference + 3 Worked Step-by-Step Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
          <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
            1. Otros cuadrantes (II, III y IV)
          </h3>
          <div className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 space-y-2">
            <p>
              <strong>II cuadrante (<MathFormula tex="180^\circ - \alpha" />):</strong> seno positivo, coseno y tangente negativos.
            </p>
            <p>
              <strong>III cuadrante (<MathFormula tex="180^\circ + \alpha" />):</strong> seno y coseno negativos, tangente positiva.
            </p>
            <p>
              <strong>IV cuadrante (<MathFormula tex="360^\circ - \alpha" />):</strong> coseno positivo, seno y tangente negativos.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-xs space-y-1">
            <p className="font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">Ejemplo: cos 240°</p>
            <MathFormula tex="240^\circ = 180^\circ + 60^\circ \implies \cos 240^\circ = -\cos 60^\circ = -\frac{1}{2}" />
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
          <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
            2. Ángulos negativos (−α)
          </h3>
          <div className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 space-y-1.5">
            <p>Por simetría respecto al eje X (misma abscisa, ordenada opuesta):</p>
            <div className="py-1 space-y-1">
              <div><MathFormula tex="\sin(-\alpha) = -\sin\alpha" /></div>
              <div><MathFormula tex="\cos(-\alpha) = +\cos\alpha" /></div>
              <div><MathFormula tex="\tan(-\alpha) = -\tan\alpha" /></div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-xs space-y-1">
            <p className="font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">Ejemplo: sen(−150°)</p>
            <MathFormula tex="\sin(-150^\circ) = -\sin 150^\circ = -\sin 30^\circ = -\frac{1}{2}" />
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
          <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
            3. Ángulos mayores de 360°
          </h3>
          <div className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 space-y-2">
            <p>
              Divide el ángulo entre <MathFormula tex="360^\circ" /> para separar las vueltas completas <MathFormula tex="k" /> y quédate con el resto <MathFormula tex="r" />:
            </p>
            <div>
              <MathFormula tex="\theta = k \cdot 360^\circ + r \implies \text{razón}(\theta) = \text{razón}(r)" />
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-xs space-y-1">
            <p className="font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">Ejemplo: tan 1125°</p>
            <MathFormula tex="1125^\circ = 3\cdot 360^\circ + 45^\circ \implies \tan 1125^\circ = \tan 45^\circ = 1" />
          </div>
        </div>
      </div>

      {/* Practice Exercises (in terms of a first-quadrant trigonometric ratio) */}
      <ReductionExerciseCard />
    </div>
  );
}
