import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import { ExerciseCard, type ExerciseItem } from '../ExerciseCard';
import { formatDecimal } from '../../utils/mathParser';

const NOTABLE_EXERCISES: ExerciseItem[] = [
  {
    id: 'not-b1',
    difficulty: 'basico',
    prompt: 'Indica el valor exacto de sen 60° (obtenido a partir de la altura del triángulo equilátero).',
    promptTex: '\\sin 60^\\circ = \\text{?}',
    expected: Math.sqrt(3) / 2,
    expectedTex: '\\frac{\\sqrt{3}}{2}',
    hint: 'En la mitad de un triángulo equilátero de lado L, el cateto opuesto a 60° es la altura h = L√3/2.',
    steps: [
      { text: 'En el triángulo rectángulo mitad del equilátero de lado L, la hipotenusa es L y el cateto opuesto a 60° es la altura:', tex: 'h = \\frac{L\\sqrt{3}}{2}' },
      { text: 'Dividimos cateto opuesto entre hipotenusa (L se simplifica):', tex: '\\sin 60^\\circ = \\frac{L\\sqrt{3}/2}{L} = \\frac{\\sqrt{3}}{2}' },
    ],
  },
  {
    id: 'not-b2',
    difficulty: 'basico',
    prompt: 'Indica el valor exacto de cos 45° deducido a partir de la diagonal de un cuadrado.',
    promptTex: '\\cos 45^\\circ = \\text{?}',
    expected: Math.sqrt(2) / 2,
    expectedTex: '\\frac{\\sqrt{2}}{2}',
    hint: 'La diagonal de un cuadrado de lado L mide L√2. Divide el lado L entre L√2 y racionaliza.',
    steps: [
      { text: 'En el cuadrado de lado L, la diagonal mide:', tex: 'd = \\sqrt{L^2 + L^2} = L\\sqrt{2}' },
      { text: 'Dividimos el cateto contiguo L entre la hipotenusa d y racionalizamos:', tex: '\\cos 45^\\circ = \\frac{L}{L\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}' },
    ],
  },
  {
    id: 'not-b3',
    difficulty: 'basico',
    prompt: 'Indica el valor exacto de tan 30°.',
    promptTex: '\\tan 30^\\circ = \\text{?}',
    expected: Math.sqrt(3) / 3,
    expectedTex: '\\frac{\\sqrt{3}}{3}',
    hint: 'Divide sen 30° = 1/2 entre cos 30° = √3/2 y racionaliza.',
    steps: [
      { text: 'En el medio triángulo equilátero, el cateto opuesto a 30° es L/2 y el contiguo es L√3/2:', tex: '\\tan 30^\\circ = \\frac{L/2}{L\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}}' },
      { text: 'Racionalizamos multiplicando por √3 arriba y abajo:', tex: '\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}' },
    ],
  },
  {
    id: 'not-m1',
    difficulty: 'intermedio',
    prompt: 'Calcula el valor exacto de la siguiente expresión utilizando los ángulos notables:',
    promptTex: '2\\sin 30^\\circ + \\tan 45^\\circ',
    expected: 2,
    expectedTex: '2',
    hint: 'Sustituye sen 30° = 1/2 y tan 45° = 1.',
    steps: [
      { text: 'Sustituimos los valores exactos de 30° y 45°:', tex: '2\\cdot\\frac{1}{2} + 1' },
      { text: 'Operamos:', tex: '1 + 1 = 2' },
    ],
  },
  {
    id: 'not-m2',
    difficulty: 'intermedio',
    prompt: 'Un triángulo equilátero tiene lado L = 8 cm. Calcula la medida exacta de su altura h (en cm).',
    promptTex: 'L = 8\\text{ cm} \\implies h = L\\cdot\\sin 60^\\circ = \\text{?}',
    expected: 4 * Math.sqrt(3),
    expectedTex: '4\\sqrt{3}',
    hint: 'Multiplica el lado 8 por sen 60° = √3/2.',
    steps: [
      { text: 'La altura divide al equilátero en dos triángulos rectángulos con ángulo de 60°:', tex: 'h = L\\cdot\\sin 60^\\circ = 8\\cdot\\frac{\\sqrt{3}}{2}' },
      { text: 'Simplificamos:', tex: 'h = 4\\sqrt{3}\\text{ cm} \\approx 6{,}928\\text{ cm}' },
    ],
  },
  {
    id: 'not-m3',
    difficulty: 'intermedio',
    prompt: 'Calcula el valor exacto de la expresión:',
    promptTex: '\\sin^2 45^\\circ + \\cos^2 30^\\circ',
    expected: 5 / 4,
    expectedTex: '\\frac{5}{4} = 1{,}25',
    hint: 'Eleva al cuadrado √2/2 y √3/2 antes de sumar las fracciones.',
    steps: [
      { text: 'Sustituimos cada razón notable:', tex: '\\left(\\frac{\\sqrt{2}}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{2}{4} + \\frac{3}{4}' },
      { text: 'Sumamos los numeradores:', tex: '\\frac{5}{4} = 1{,}25' },
    ],
  },
  {
    id: 'not-a1',
    difficulty: 'avanzado',
    prompt: 'Halla el valor exacto simplificado de la siguiente expresión:',
    promptTex: '\\tan^2 60^\\circ - 2\\sin^2 45^\\circ + \\cos 60^\\circ',
    expected: 2.5,
    expectedTex: '\\frac{5}{2} = 2{,}5',
    hint: 'Recuerda que tan 60° = √3, sen 45° = √2/2 y cos 60° = 1/2.',
    steps: [
      { text: 'Sustituimos los valores exactos:', tex: '(\\sqrt{3})^2 - 2\\left(\\frac{\\sqrt{2}}{2}\\right)^2 + \\frac{1}{2}' },
      { text: 'Calculamos los cuadrados:', tex: '3 - 2\\cdot\\frac{2}{4} + \\frac{1}{2} = 3 - 1 + \\frac{1}{2}' },
      { text: 'Simplificamos la suma final:', tex: '2 + \\frac{1}{2} = \\frac{5}{2} = 2{,}5' },
    ],
  },
  {
    id: 'not-a2',
    difficulty: 'avanzado',
    prompt: 'Calcula el valor exacto de la fracción trigonométrica:',
    promptTex: '\\frac{\\sin 60^\\circ \\cdot \\cos 30^\\circ}{\\tan 30^\\circ \\cdot \\tan 60^\\circ}',
    expected: 3 / 4,
    expectedTex: '\\frac{3}{4} = 0{,}75',
    hint: 'Observa que tan 30° · tan 60° = (√3/3) · √3 = 1.',
    steps: [
      { text: 'Calculamos el numerador:', tex: '\\sin 60^\\circ \\cdot \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{3}}{2} = \\frac{3}{4}' },
      { text: 'Calculamos el denominador:', tex: '\\tan 30^\\circ \\cdot \\tan 60^\\circ = \\frac{\\sqrt{3}}{3}\\cdot\\sqrt{3} = \\frac{3}{3} = 1' },
      { text: 'Dividimos ambos resultados:', tex: '\\frac{3/4}{1} = \\frac{3}{4} = 0{,}75' },
    ],
  },
  {
    id: 'not-a3',
    difficulty: 'avanzado',
    prompt: 'Determina el valor exacto de:',
    promptTex: '\\frac{2\\cos 45^\\circ \\cdot \\sin 45^\\circ + \\tan^2 30^\\circ}{\\cos 0^\\circ + \\sin 30^\\circ}',
    expected: 8 / 9,
    expectedTex: '\\frac{8}{9}',
    hint: 'Sustituye cos 45° · sen 45° = 1/2, tan²30° = 1/3, cos 0° = 1 y sen 30° = 1/2.',
    steps: [
      { text: 'Evaluamos el numerador:', tex: '2\\cdot\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{2}}{2} + \\left(\\frac{\\sqrt{3}}{3}\\right)^2 = 1 + \\frac{1}{3} = \\frac{4}{3}' },
      { text: 'Evaluamos el denominador:', tex: '1 + \\frac{1}{2} = \\frac{3}{2}' },
      { text: 'Dividimos las fracciones:', tex: '\\frac{4/3}{3/2} = \\frac{4 \\cdot 2}{3 \\cdot 3} = \\frac{8}{9}' },
    ],
  },
];

const TABLE_ROWS = [
  { deg: '0°', rad: '0', sin: '0', cos: '1', tan: '0' },
  { deg: '30°', rad: '\\frac{\\pi}{6}', sin: '\\frac{1}{2}', cos: '\\frac{\\sqrt{3}}{2}', tan: '\\frac{\\sqrt{3}}{3}' },
  { deg: '45°', rad: '\\frac{\\pi}{4}', sin: '\\frac{\\sqrt{2}}{2}', cos: '\\frac{\\sqrt{2}}{2}', tan: '1' },
  { deg: '60°', rad: '\\frac{\\pi}{3}', sin: '\\frac{\\sqrt{3}}{2}', cos: '\\frac{1}{2}', tan: '\\sqrt{3}' },
  { deg: '90°', rad: '\\frac{\\pi}{2}', sin: '1', cos: '0', tan: '\\nexists' },
];

export function NotableAnglesSection() {
  const [construction, setConstruction] = useState<'square' | 'equilateral'>('square');
  const [step, setStep] = useState<number>(4);
  const [focusAngle, setFocusAngle] = useState<30 | 60>(60);

  const activeAngleLabel = construction === 'square' ? '45°' : `${focusAngle}°`;

  const summaryRatios =
    construction === 'square'
      ? {
          sinTex: '\\frac{L}{L\\sqrt{2}} = \\frac{\\sqrt{2}}{2}',
          cosTex: '\\frac{L}{L\\sqrt{2}} = \\frac{\\sqrt{2}}{2}',
          tanTex: '\\frac{L}{L} = 1',
          sinDec: formatDecimal(Math.SQRT1_2, 4),
          cosDec: formatDecimal(Math.SQRT1_2, 4),
          tanDec: '1,0000',
        }
      : focusAngle === 60
      ? {
          sinTex: '\\frac{L\\sqrt{3}/2}{L} = \\frac{\\sqrt{3}}{2}',
          cosTex: '\\frac{L/2}{L} = \\frac{1}{2}',
          tanTex: '\\frac{L\\sqrt{3}/2}{L/2} = \\sqrt{3}',
          sinDec: formatDecimal(Math.sqrt(3) / 2, 4),
          cosDec: '0,5000',
          tanDec: formatDecimal(Math.sqrt(3), 4),
        }
      : {
          sinTex: '\\frac{L/2}{L} = \\frac{1}{2}',
          cosTex: '\\frac{L\\sqrt{3}/2}{L} = \\frac{\\sqrt{3}}{2}',
          tanTex: '\\frac{L/2}{L\\sqrt{3}/2} = \\frac{\\sqrt{3}}{3}',
          sinDec: '0,5000',
          cosDec: formatDecimal(Math.sqrt(3) / 2, 4),
          tanDec: formatDecimal(Math.sqrt(3) / 3, 4),
        };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#93a5ff] font-medium">
          Apartado 03 · Demostraciones geométricas exactas
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-slate-100">
          Ángulos notables (30°, 45° y 60°)
        </h2>
        <p className="text-stone-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Deduce las razones exactas de 45° a partir de un cuadrado de lado <span className="font-mono-math font-semibold">L</span>, y las de 30° y 60° a partir de un triángulo equilátero de lado <span className="font-mono-math font-semibold">L</span>, aplicando el teorema de Pitágoras y simplificando <span className="font-mono-math font-semibold">L</span> en cada cociente.
        </p>
      </div>

      {/* Main Interactive Proof Laboratory */}
      <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.10] p-5 sm:p-8 shadow-sm transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: SVG Geometric Construction + Pythagoras Calculation + 3 Exact Ratio Summary Cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
              {construction === 'square' ? (
                <svg
                  viewBox="0 0 380 285"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Demostración de las razones de 45 grados a partir de un cuadrado de lado L"
                >
                  {/* Full Square */}
                  <rect
                    x="100"
                    y="45"
                    width="180"
                    height="180"
                    className={
                      step >= 2
                        ? 'fill-stone-100/70 dark:fill-slate-800/40 stroke-stone-300 dark:stroke-slate-700'
                        : 'fill-[#1c2b8c]/8 dark:fill-[#6b80ff]/12 stroke-stone-700 dark:stroke-slate-300'
                    }
                    strokeWidth="2"
                  />

                  {/* Highlighted right triangle (bottom-right half) when step >= 2 */}
                  {step >= 2 && (
                    <polygon
                      points="100,225 280,225 280,45"
                      className="fill-[#1c2b8c]/10 dark:fill-[#6b80ff]/18"
                    />
                  )}

                  {/* Bottom side (adjacent to 45°) */}
                  <line
                    x1="100"
                    y1="225"
                    x2="280"
                    y2="225"
                    className={
                      step >= 4
                        ? 'stroke-[#1c2b8c] dark:stroke-[#6b80ff]'
                        : 'stroke-stone-800 dark:stroke-slate-200'
                    }
                    strokeWidth={step >= 4 ? '3.8' : '2.2'}
                  />
                  {/* Right side (opposite to 45°) */}
                  <line
                    x1="280"
                    y1="225"
                    x2="280"
                    y2="45"
                    className={
                      step >= 4
                        ? 'stroke-rose-700 dark:stroke-rose-400'
                        : 'stroke-stone-800 dark:stroke-slate-200'
                    }
                    strokeWidth={step >= 4 ? '3.8' : '2.2'}
                  />

                  {/* Right angle at bottom-right */}
                  <polyline
                    points="264,225 264,209 280,209"
                    fill="none"
                    className="stroke-stone-500 dark:stroke-slate-400"
                    strokeWidth="1.6"
                  />

                  {/* Top and Left side labels at step 1 to show all 4 sides = L */}
                  {step === 1 && (
                    <>
                      <text x="190" y="37" textAnchor="middle" className="fill-stone-500 dark:fill-slate-400 text-[13px] font-mono-math font-semibold">
                        L
                      </text>
                      <text x="86" y="139" textAnchor="end" className="fill-stone-500 dark:fill-slate-400 text-[13px] font-mono-math font-semibold">
                        L
                      </text>
                    </>
                  )}

                  {/* Diagonal (step >= 2) */}
                  {step >= 2 && (
                    <line
                      x1="100"
                      y1="225"
                      x2="280"
                      y2="45"
                      className="stroke-amber-700 dark:stroke-amber-400"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  )}

                  {/* 45° angle arcs (step >= 2) */}
                  {step >= 2 && (
                    <>
                      <path
                        d="M 134 225 A 34 34 0 0 0 124 201"
                        fill="none"
                        className="stroke-amber-600 dark:stroke-amber-400"
                        strokeWidth="2.2"
                      />
                      <text x="139" y="213" className="fill-amber-700 dark:fill-amber-400 text-[12px] font-mono-math font-semibold">
                        45°
                      </text>
                      <path
                        d="M 280 79 A 34 34 0 0 1 256 69"
                        fill="none"
                        className="stroke-stone-400 dark:stroke-slate-500"
                        strokeWidth="1.6"
                      />
                      <text x="249" y="90" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                        45°
                      </text>
                    </>
                  )}

                  {/* Side Labels */}
                  <text x="190" y="248" textAnchor="middle" className="fill-[#1c2b8c] dark:fill-[#8ea1ff] text-[13px] font-mono-math font-semibold">
                    L {step >= 4 ? '(contiguo)' : ''}
                  </text>
                  <text x="294" y="138" textAnchor="start" className="fill-rose-700 dark:fill-rose-400 text-[13px] font-mono-math font-semibold">
                    L
                  </text>
                  {step >= 4 && (
                    <text x="294" y="154" textAnchor="start" className="fill-rose-700 dark:fill-rose-400 text-[11px] font-mono-math">
                      (opuesto)
                    </text>
                  )}

                  {/* Diagonal length label (step >= 2) */}
                  {step === 2 && (
                    <g transform="translate(182, 130) rotate(-45)">
                      <text
                        x="0"
                        y="-8"
                        textAnchor="middle"
                        className="fill-amber-800 dark:fill-amber-300 text-[13px] font-mono-math font-semibold"
                      >
                        d
                      </text>
                    </g>
                  )}
                  {step >= 3 && (
                    <g transform="translate(180, 128) rotate(-45)">
                      <text
                        x="0"
                        y="-9"
                        textAnchor="middle"
                        className="fill-amber-800 dark:fill-amber-300 text-[13px] font-mono-math font-semibold"
                      >
                        d = L√2
                      </text>
                    </g>
                  )}

                  <text x="16" y="22" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                    Cuadrado de lado L · Paso {step} de 4
                  </text>
                </svg>
              ) : (
                /* Equilateral Triangle SVG for 30° and 60° */
                <svg
                  viewBox="0 0 380 285"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Demostración de las razones de 30 y 60 grados a partir de un triángulo equilátero de lado L"
                >
                  {/* Full Equilateral Triangle: Apex (190, 42), Bottom-Left (80, 232.5), Bottom-Right (300, 232.5) */}
                  <polygon
                    points="190,42 80,232.5 300,232.5"
                    className={
                      step >= 2
                        ? 'fill-stone-100/70 dark:fill-slate-800/40 stroke-stone-300 dark:stroke-slate-700'
                        : 'fill-[#1c2b8c]/8 dark:fill-[#6b80ff]/12 stroke-stone-700 dark:stroke-slate-300'
                    }
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  {/* Highlighted right half-triangle (step >= 2) */}
                  {step >= 2 && (
                    <polygon
                      points="190,42 190,232.5 300,232.5"
                      className="fill-[#1c2b8c]/10 dark:fill-[#6b80ff]/18"
                    />
                  )}

                  {/* Height segment h (step >= 2) */}
                  {step >= 2 && (
                    <line
                      x1="190"
                      y1="42"
                      x2="190"
                      y2="232.5"
                      className={
                        step >= 4
                          ? focusAngle === 60
                            ? 'stroke-rose-700 dark:stroke-rose-400'
                            : 'stroke-[#1c2b8c] dark:stroke-[#6b80ff]'
                          : 'stroke-amber-700 dark:stroke-amber-400'
                      }
                      strokeWidth={step >= 4 ? '3.8' : '2.8'}
                      strokeDasharray={step === 2 ? '6 4' : undefined}
                    />
                  )}

                  {/* Half base segment L/2 (step >= 2) */}
                  {step >= 2 && (
                    <line
                      x1="190"
                      y1="232.5"
                      x2="300"
                      y2="232.5"
                      className={
                        step >= 4
                          ? focusAngle === 60
                            ? 'stroke-[#1c2b8c] dark:stroke-[#6b80ff]'
                            : 'stroke-rose-700 dark:stroke-rose-400'
                          : 'stroke-stone-800 dark:stroke-slate-200'
                      }
                      strokeWidth={step >= 4 ? '3.8' : '2.4'}
                    />
                  )}

                  {/* Right hypotenuse L */}
                  <line
                    x1="190"
                    y1="42"
                    x2="300"
                    y2="232.5"
                    className="stroke-stone-800 dark:stroke-slate-200"
                    strokeWidth="2.6"
                  />

                  {/* Right angle at base midpoint */}
                  {step >= 2 && (
                    <polyline
                      points="190,218 204,218 204,232.5"
                      fill="none"
                      className="stroke-stone-500 dark:stroke-slate-400"
                      strokeWidth="1.5"
                    />
                  )}

                  {/* 60° angle arc at bottom-right */}
                  <path
                    d="M 270 232.5 A 30 30 0 0 1 285 206.5"
                    fill="none"
                    className={
                      focusAngle === 60 && step >= 2
                        ? 'stroke-amber-600 dark:stroke-amber-400'
                        : 'stroke-stone-400 dark:stroke-slate-500'
                    }
                    strokeWidth={focusAngle === 60 ? '2.6' : '1.6'}
                  />
                  <text
                    x="252"
                    y="222"
                    className={`text-[12px] font-mono-math font-semibold ${
                      focusAngle === 60 && step >= 2
                        ? 'fill-amber-700 dark:fill-amber-400'
                        : 'fill-stone-500 dark:fill-slate-400'
                    }`}
                  >
                    60°
                  </text>

                  {/* 30° angle arc at top-right half (step >= 2) */}
                  {step >= 2 && (
                    <>
                      <path
                        d="M 190 78 A 36 36 0 0 0 208 73.2"
                        fill="none"
                        className={
                          focusAngle === 30
                            ? 'stroke-amber-600 dark:stroke-amber-400'
                            : 'stroke-stone-400 dark:stroke-slate-500'
                        }
                        strokeWidth={focusAngle === 30 ? '2.6' : '1.6'}
                      />
                      <text
                        x="196"
                        y="95"
                        className={`text-[12px] font-mono-math font-semibold ${
                          focusAngle === 30
                            ? 'fill-amber-700 dark:fill-amber-400'
                            : 'fill-stone-500 dark:fill-slate-400'
                        }`}
                      >
                        30°
                      </text>
                    </>
                  )}

                  {/* Side labels */}
                  {step === 1 && (
                    <text x="122" y="132" textAnchor="end" className="fill-stone-500 dark:fill-slate-400 text-[13px] font-mono-math font-semibold">
                      L
                    </text>
                  )}
                  <text x="260" y="132" className="fill-stone-800 dark:fill-slate-200 text-[13px] font-mono-math font-semibold">
                    L
                  </text>
                  {step === 1 ? (
                    <text x="190" y="254" textAnchor="middle" className="fill-stone-700 dark:fill-slate-300 text-[13px] font-mono-math font-semibold">
                      L
                    </text>
                  ) : (
                    <>
                      {step === 2 && (
                        <text x="135" y="254" textAnchor="middle" className="fill-stone-400 dark:fill-slate-500 text-[12px] font-mono-math">
                          L/2
                        </text>
                      )}
                      <text
                        x="245"
                        y="254"
                        textAnchor="middle"
                        className={`text-[13px] font-mono-math font-semibold ${
                          step >= 4
                            ? focusAngle === 60
                              ? 'fill-[#1c2b8c] dark:fill-[#8ea1ff]'
                              : 'fill-rose-700 dark:fill-rose-400'
                            : 'fill-stone-700 dark:fill-slate-300'
                        }`}
                      >
                        L/2
                      </text>
                      {step === 2 && (
                        <text x="180" y="148" textAnchor="end" className="fill-amber-800 dark:fill-amber-300 text-[13px] font-mono-math font-semibold">
                          h
                        </text>
                      )}
                      {step >= 3 && (
                        <text
                          x="180"
                          y="148"
                          textAnchor="end"
                          className={`text-[13px] font-mono-math font-semibold ${
                            step >= 4
                              ? focusAngle === 60
                                ? 'fill-rose-700 dark:fill-rose-400'
                                : 'fill-[#1c2b8c] dark:fill-[#8ea1ff]'
                              : 'fill-amber-800 dark:fill-amber-300'
                          }`}
                        >
                          h = L√3/2
                        </text>
                      )}
                    </>
                  )}

                  <text x="16" y="22" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                    Triángulo equilátero de lado L · Paso {step} de 4
                  </text>
                </svg>
              )}

              {/* Explicit Pythagorean Theorem Calculation Strip */}
              <div className="pt-3.5 border-t border-stone-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-math text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                    {construction === 'square'
                      ? 'Teorema de Pitágoras · Cálculo de la diagonal d'
                      : 'Teorema de Pitágoras · Cálculo de la altura h'}
                  </p>
                  <span className="font-mono-math text-[11px] text-stone-500 dark:text-slate-400">
                    Lado general L
                  </span>
                </div>
                <div className="rounded-lg bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 px-3 py-2.5 overflow-x-auto text-stone-900 dark:text-slate-100">
                  {construction === 'square' ? (
                    <MathFormula
                      tex="d^2 = L^2 + L^2 \implies d^2 = 2L^2 \implies d = \sqrt{2L^2} = L\sqrt{2}"
                      display
                      className="text-xs sm:text-sm"
                    />
                  ) : (
                    <MathFormula
                      tex="L^2 = h^2 + \left(\frac{L}{2}\right)^2 \implies h^2 = L^2 - \frac{L^2}{4} = \frac{3L^2}{4} \implies h = \sqrt{\frac{3L^2}{4}} = \frac{L\sqrt{3}}{2}"
                      display
                      className="text-xs sm:text-sm"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* 3 Exact Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm overflow-x-auto">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                  sen {activeAngleLabel}
                </p>
                <div className="text-stone-900 dark:text-slate-100 mt-1 text-sm">
                  <MathFormula tex={summaryRatios.sinTex} />
                </div>
                <p className="font-mono-math text-[11px] text-stone-500 dark:text-slate-400 mt-1">
                  ≈ {summaryRatios.sinDec}
                </p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm overflow-x-auto">
                <p className="text-xs font-semibold text-[#1c2b8c] dark:text-[#8ea1ff]">
                  cos {activeAngleLabel}
                </p>
                <div className="text-stone-900 dark:text-slate-100 mt-1 text-sm">
                  <MathFormula tex={summaryRatios.cosTex} />
                </div>
                <p className="font-mono-math text-[11px] text-stone-500 dark:text-slate-400 mt-1">
                  ≈ {summaryRatios.cosDec}
                </p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm overflow-x-auto">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  tan {activeAngleLabel}
                </p>
                <div className="text-stone-900 dark:text-slate-100 mt-1 text-sm">
                  <MathFormula tex={summaryRatios.tanTex} />
                </div>
                <p className="font-mono-math text-[11px] text-stone-500 dark:text-slate-400 mt-1">
                  ≈ {summaryRatios.tanDec}
                </p>
              </div>
            </div>
          </div>

          {/* Right Controls Panel */}
          <div className="lg:col-span-5 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
                Demostración paso a paso
              </h3>
              <button
                type="button"
                onClick={() => {
                  setStep(4);
                  setFocusAngle(60);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            {/* Figure selector */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setConstruction('square');
                  setStep(4);
                }}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  construction === 'square'
                    ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                    : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                Cuadrado (45°)
              </button>
              <button
                type="button"
                onClick={() => {
                  setConstruction('equilateral');
                  setStep(4);
                }}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  construction === 'equilateral'
                    ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                    : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                Equilátero (30° y 60°)
              </button>
            </div>

            {/* Focus angle toggle for equilateral */}
            {construction === 'equilateral' && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                  Ángulo de referencia en el triángulo mitad
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {([30, 60] as const).map((ang) => (
                    <button
                      key={ang}
                      type="button"
                      onClick={() => setFocusAngle(ang)}
                      className={`py-2 rounded-lg text-xs font-mono-math font-semibold border transition-colors cursor-pointer ${
                        focusAngle === ang
                          ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white border-[#1c2b8c]'
                          : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                      }`}
                    >
                      Enfocar {ang}°
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Construction Step Selector */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                Pasos de la demostración (lado general L)
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { num: 1, label: 'Paso 1' },
                  { num: 2, label: 'Paso 2' },
                  { num: 3, label: 'Paso 3' },
                  { num: 4, label: 'Paso 4' },
                ].map((s) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setStep(s.num)}
                    className={`py-2 rounded-lg text-xs font-mono-math font-semibold border transition-colors cursor-pointer ${
                      step === s.num
                        ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white border-[#1c2b8c]'
                        : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Step Explanation Box */}
            <div className="p-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-xs sm:text-sm text-stone-700 dark:text-slate-300 space-y-2.5 leading-relaxed overflow-x-auto">
              {construction === 'square' ? (
                <>
                  {step === 1 && (
                    <p>
                      Partimos de un <strong>cuadrado de lado <MathFormula tex="L" /></strong>. Sus cuatro lados miden <MathFormula tex="L" /> y sus cuatro ángulos interiores son rectos (<MathFormula tex="90^\circ" />).
                    </p>
                  )}
                  {step === 2 && (
                    <p>
                      Trazamos una <strong>diagonal <MathFormula tex="d" /></strong>: divide el cuadrado en dos triángulos rectángulos isósceles de catetos <MathFormula tex="L" /> y <MathFormula tex="L" />, cuyos ángulos agudos miden exactamente <MathFormula tex="\frac{90^\circ}{2} = 45^\circ" />.
                    </p>
                  )}
                  {step === 3 && (
                    <div className="space-y-2">
                      <p>Aplicamos el <strong>teorema de Pitágoras</strong> en el triángulo rectángulo de catetos <MathFormula tex="L" /> y <MathFormula tex="L" /> para calcular la diagonal <MathFormula tex="d" />:</p>
                      <MathFormula tex="d^2 = L^2 + L^2 = 2L^2" display />
                      <MathFormula tex="d = \sqrt{2L^2} = L\sqrt{2}" display />
                    </div>
                  )}
                  {step === 4 && (
                    <div className="space-y-2">
                      <p>Con catetos <MathFormula tex="L" /> e hipotenusa <MathFormula tex="d = L\sqrt{2}" />, sustituimos, simplificamos <MathFormula tex="L" /> y racionalizamos:</p>
                      <MathFormula tex="\sin 45^\circ = \frac{L}{L\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}" display />
                      <MathFormula tex="\cos 45^\circ = \frac{L}{L\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}" display />
                      <MathFormula tex="\tan 45^\circ = \frac{L}{L} = 1" display />
                    </div>
                  )}
                </>
              ) : (
                <>
                  {step === 1 && (
                    <p>
                      Partimos de un <strong>triángulo equilátero de lado <MathFormula tex="L" /></strong>. Sus tres lados miden <MathFormula tex="L" /> y sus tres ángulos interiores miden <MathFormula tex="\frac{180^\circ}{3} = 60^\circ" />.
                    </p>
                  )}
                  {step === 2 && (
                    <p>
                      Trazamos la <strong>altura <MathFormula tex="h" /></strong> desde el vértice superior: divide la base en dos mitades iguales de medida <MathFormula tex="\frac{L}{2}" /> y el ángulo superior en dos ángulos de <MathFormula tex="\frac{60^\circ}{2} = 30^\circ" />.
                    </p>
                  )}
                  {step === 3 && (
                    <div className="space-y-2">
                      <p>En el triángulo rectángulo mitad (hipotenusa <MathFormula tex="L" /> y catetos <MathFormula tex="\frac{L}{2}" /> y <MathFormula tex="h" />), aplicamos el <strong>teorema de Pitágoras</strong>:</p>
                      <MathFormula tex="L^2 = h^2 + \left(\frac{L}{2}\right)^2 \implies h^2 = L^2 - \frac{L^2}{4} = \frac{3L^2}{4}" display />
                      <MathFormula tex="h = \sqrt{\frac{3L^2}{4}} = \frac{L\sqrt{3}}{2}" display />
                    </div>
                  )}
                  {step === 4 && (
                    <div className="space-y-2">
                      <p>
                        Sustituimos <MathFormula tex="h = \frac{L\sqrt{3}}{2}" />, base <MathFormula tex="\frac{L}{2}" /> e hipotenusa <MathFormula tex="L" />. Al simplificar <MathFormula tex="L" /> para <strong>{focusAngle}°</strong>:
                      </p>
                      {focusAngle === 60 ? (
                        <>
                          <MathFormula tex="\sin 60^\circ = \frac{\frac{L\sqrt{3}}{2}}{L} = \frac{\sqrt{3}}{2}" display />
                          <MathFormula tex="\cos 60^\circ = \frac{\frac{L}{2}}{L} = \frac{1}{2}" display />
                          <MathFormula tex="\tan 60^\circ = \frac{\frac{L\sqrt{3}}{2}}{\frac{L}{2}} = \sqrt{3}" display />
                        </>
                      ) : (
                        <>
                          <MathFormula tex="\sin 30^\circ = \frac{\frac{L}{2}}{L} = \frac{1}{2}" display />
                          <MathFormula tex="\cos 30^\circ = \frac{\frac{L\sqrt{3}}{2}}{L} = \frac{\sqrt{3}}{2}" display />
                          <MathFormula tex="\tan 30^\circ = \frac{\frac{L}{2}}{\frac{L\sqrt{3}}{2}} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}" display />
                        </>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Table & Worked Example */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
            Tabla resumen de ángulos notables
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center border-collapse">
              <thead>
                <tr className="border-b border-stone-200 dark:border-slate-800 text-stone-500 dark:text-slate-400">
                  <th className="py-2.5 text-left font-semibold">Ángulo</th>
                  <th className="py-2.5 font-semibold">Radianes</th>
                  <th className="py-2.5 font-semibold text-rose-700 dark:text-rose-400">sen α</th>
                  <th className="py-2.5 font-semibold text-[#1c2b8c] dark:text-[#8ea1ff]">cos α</th>
                  <th className="py-2.5 font-semibold text-emerald-700 dark:text-emerald-400">tan α</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800/70">
                {TABLE_ROWS.map((row) => (
                  <tr key={row.deg} className="hover:bg-stone-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 text-left font-mono-math font-semibold text-stone-900 dark:text-slate-100">
                      {row.deg}
                    </td>
                    <td className="py-3 text-stone-600 dark:text-slate-400">
                      <MathFormula tex={row.rad} />
                    </td>
                    <td className="py-3 text-stone-900 dark:text-slate-100">
                      <MathFormula tex={row.sin} />
                    </td>
                    <td className="py-3 text-stone-900 dark:text-slate-100">
                      <MathFormula tex={row.cos} />
                    </td>
                    <td className="py-3 text-stone-900 dark:text-slate-100">
                      <MathFormula tex={row.tan} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500 dark:text-slate-400">
            Regla mnemotécnica del seno: para 0°, 30°, 45°, 60° y 90° los valores siguen la secuencia <MathFormula tex="\frac{\sqrt{0}}{2},\; \frac{\sqrt{1}}{2},\; \frac{\sqrt{2}}{2},\; \frac{\sqrt{3}}{2},\; \frac{\sqrt{4}}{2}" />, y el coseno recorre el orden inverso.
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
            Ejemplo paso a paso
          </h3>
          <p className="text-sm text-stone-700 dark:text-slate-300">
            Calcula sin calculadora el valor exacto de:
          </p>
          <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800">
            <MathFormula tex="E = \sin^2 60^\circ + \cos 30^\circ \cdot \tan 60^\circ" display />
          </div>
          <ol className="space-y-2.5 text-sm text-stone-700 dark:text-slate-300">
            <li>
              <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff] mr-1.5">1.</span>
              Sustituimos las razones exactas:
              <div className="pl-5 mt-1">
                <MathFormula tex="E = \left(\frac{\sqrt{3}}{2}\right)^2 + \frac{\sqrt{3}}{2}\cdot\sqrt{3}" />
              </div>
            </li>
            <li>
              <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff] mr-1.5">2.</span>
              Operamos potencias y productos:
              <div className="pl-5 mt-1">
                <MathFormula tex="E = \frac{3}{4} + \frac{3}{2} = \frac{3}{4} + \frac{6}{4} = \frac{9}{4}" />
              </div>
            </li>
          </ol>
        </div>
      </div>

      {/* Practice Exercises */}
      <ExerciseCard
        title="Practica: Ángulos notables"
        subtitle="Calcula valores exactos usando las deducciones del cuadrado y del triángulo equilátero."
        exercises={NOTABLE_EXERCISES}
      />
    </div>
  );
}
