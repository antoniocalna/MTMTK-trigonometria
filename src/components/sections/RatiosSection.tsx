import { useRef, useState, type PointerEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import { ExerciseCard, type ExerciseItem } from '../ExerciseCard';
import {
  DEG_TO_RAD,
  RAD_TO_DEG,
  formatAngleRadiansTex,
  formatDecimal,
  getExactTrigTex,
  getQuadrantInfo,
} from '../../utils/mathParser';

function MiniRightTriangle({
  opp,
  adj,
  hyp,
  highlight,
}: {
  opp: string;
  adj: string;
  hyp: string;
  highlight?: 'sin' | 'cos' | 'tan';
}) {
  return (
    <svg viewBox="0 0 220 155" className="w-full max-w-[230px] h-auto" aria-label="Triángulo rectángulo del ejercicio">
      {/* Triangle */}
      <polygon
        points="28,125 182,125 182,30"
        className="fill-[#1c2b8c]/5 dark:fill-[#6b80ff]/10 stroke-stone-700 dark:stroke-slate-300"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Highlighted sides */}
      {highlight === 'sin' && (
        <>
          <line x1="182" y1="125" x2="182" y2="30" stroke="#be123c" strokeWidth="3.2" />
          <line x1="28" y1="125" x2="182" y2="30" stroke="#1c2b8c" strokeWidth="2.8" />
        </>
      )}
      {highlight === 'cos' && (
        <>
          <line x1="28" y1="125" x2="182" y2="125" stroke="#1c2b8c" strokeWidth="3.2" />
          <line x1="28" y1="125" x2="182" y2="30" stroke="#475569" strokeWidth="2.6" />
        </>
      )}
      {highlight === 'tan' && (
        <>
          <line x1="182" y1="125" x2="182" y2="30" stroke="#be123c" strokeWidth="3.2" />
          <line x1="28" y1="125" x2="182" y2="125" stroke="#047857" strokeWidth="3.2" />
        </>
      )}
      {/* Right angle marker */}
      <polyline
        points="168,125 168,111 182,111"
        fill="none"
        className="stroke-stone-500 dark:stroke-slate-400"
        strokeWidth="1.5"
      />
      {/* Angle alpha arc */}
      <path
        d="M58,125 A30,30 0 0 0 53.5,109.2"
        fill="none"
        stroke="#b45309"
        strokeWidth="2"
      />
      <text x="64" y="118" className="fill-amber-700 dark:fill-amber-400 text-[13px] font-semibold font-serif italic">
        α
      </text>
      {/* Side labels */}
      <text x="105" y="144" textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[13px] font-mono-math font-semibold">
        {adj}
      </text>
      <text x="195" y="82" textAnchor="start" className="fill-stone-800 dark:fill-slate-200 text-[13px] font-mono-math font-semibold">
        {opp}
      </text>
      <text x="95" y="68" textAnchor="end" className="fill-stone-800 dark:fill-slate-200 text-[13px] font-mono-math font-semibold">
        {hyp}
      </text>
    </svg>
  );
}

const RATIOS_EXERCISES: ExerciseItem[] = [
  {
    id: 'rat-b1',
    difficulty: 'basico',
    prompt: 'Observa el triángulo rectángulo de la figura. Calcula el valor exacto de sen α.',
    promptTex: '\\sin\\alpha = \\text{?}',
    visual: <MiniRightTriangle opp="3" adj="4" hyp="5" highlight="sin" />,
    expected: 3 / 5,
    expectedTex: '\\frac{3}{5} = 0{,}6',
    hint: 'El seno de un ángulo agudo es el cociente entre el cateto opuesto y la hipotenusa.',
    steps: [
      { text: 'Identificamos el cateto opuesto a α (3) y la hipotenusa (5).' },
      { text: 'Aplicamos la definición de seno:', tex: '\\sin\\alpha = \\frac{\\text{cateto opuesto}}{\\text{hipotenusa}} = \\frac{3}{5} = 0{,}6' },
    ],
  },
  {
    id: 'rat-b2',
    difficulty: 'basico',
    prompt: 'En el triángulo rectángulo mostrado, determina el valor de cos α.',
    promptTex: '\\cos\\alpha = \\text{?}',
    visual: <MiniRightTriangle opp="5" adj="12" hyp="13" highlight="cos" />,
    expected: 12 / 13,
    expectedTex: '\\frac{12}{13}',
    hint: 'El coseno relaciona el cateto contiguo (adyacente) con la hipotenusa.',
    steps: [
      { text: 'El cateto contiguo al ángulo α mide 12 y la hipotenusa mide 13.' },
      { text: 'Sustituimos en la fórmula del coseno:', tex: '\\cos\\alpha = \\frac{\\text{cateto contiguo}}{\\text{hipotenusa}} = \\frac{12}{13} \\approx 0{,}9231' },
    ],
  },
  {
    id: 'rat-b3',
    difficulty: 'basico',
    prompt: 'Calcula la tangente del ángulo α en el siguiente triángulo rectángulo.',
    promptTex: '\\tan\\alpha = \\text{?}',
    visual: <MiniRightTriangle opp="8" adj="15" hyp="17" highlight="tan" />,
    expected: 8 / 15,
    expectedTex: '\\frac{8}{15}',
    hint: 'La tangente es el cociente entre el cateto opuesto y el cateto contiguo.',
    steps: [
      { text: 'El cateto opuesto mide 8 y el cateto contiguo mide 15.' },
      { text: 'Calculamos el cociente:', tex: '\\tan\\alpha = \\frac{\\text{cateto opuesto}}{\\text{cateto contiguo}} = \\frac{8}{15} \\approx 0{,}5333' },
    ],
  },
  {
    id: 'rat-m1',
    difficulty: 'intermedio',
    prompt: 'Un triángulo rectángulo tiene cateto opuesto a α igual a 6 y cateto contiguo igual a 8. Calcula cos α.',
    promptTex: '\\text{opuesto} = 6,\\quad \\text{contiguo} = 8 \\implies \\cos\\alpha = \\text{?}',
    visual: <MiniRightTriangle opp="6" adj="8" hyp="h" highlight="cos" />,
    expected: 4 / 5,
    expectedTex: '\\frac{4}{5} = 0{,}8',
    hint: 'Primero calcula la hipotenusa h mediante el teorema de Pitágoras.',
    steps: [
      { text: 'Hallamos la hipotenusa con Pitágoras:', tex: 'h = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10' },
      { text: 'Dividimos el cateto contiguo entre la hipotenusa y simplificamos:', tex: '\\cos\\alpha = \\frac{8}{10} = \\frac{4}{5} = 0{,}8' },
    ],
  },
  {
    id: 'rat-m2',
    difficulty: 'intermedio',
    prompt: 'El lado terminal de un ángulo α en posición estándar pasa por el punto P(-3, 4). Halla el valor exacto de sen α.',
    promptTex: 'P(-3,\\, 4) \\implies \\sin\\alpha = \\text{?}',
    expected: 4 / 5,
    expectedTex: '\\frac{4}{5} = 0{,}8',
    hint: 'Calcula la distancia r del origen al punto P y recuerda que sen α = y / r.',
    steps: [
      { text: 'Calculamos el radio vector r desde el origen (0, 0) hasta P(-3, 4):', tex: 'r = \\sqrt{(-3)^2 + 4^2} = \\sqrt{9 + 16} = 5' },
      { text: 'En cualquier cuadrante, el seno es la ordenada dividida por el radio:', tex: '\\sin\\alpha = \\frac{y}{r} = \\frac{4}{5} = 0{,}8' },
    ],
  },
  {
    id: 'rat-m3',
    difficulty: 'intermedio',
    prompt: 'El lado terminal de un ángulo β pasa por el punto Q(-5, -12). Calcula cos β.',
    promptTex: 'Q(-5,\\, -12) \\implies \\cos\\beta = \\text{?}',
    expected: -5 / 13,
    expectedTex: '-\\frac{5}{13}',
    hint: 'Como Q está en el tercer cuadrante, la abscisa x es negativa y cos β = x / r.',
    steps: [
      { text: 'Obtenemos el radio vector r:', tex: 'r = \\sqrt{(-5)^2 + (-12)^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13' },
      { text: 'Aplicamos cos β = x / r respetando el signo negativo de x:', tex: '\\cos\\beta = \\frac{-5}{13} = -\\frac{5}{13}' },
    ],
  },
  {
    id: 'rat-a1',
    difficulty: 'avanzado',
    prompt: 'En un triángulo rectángulo, la hipotenusa mide 5 y el cateto opuesto a α mide 2. Halla el valor exacto de tan α.',
    promptTex: 'h = 5,\\quad \\text{opuesto} = 2 \\implies \\tan\\alpha = \\text{?}',
    visual: <MiniRightTriangle opp="2" adj="c" hyp="5" highlight="tan" />,
    expected: 2 / Math.sqrt(21),
    expectedTex: '\\frac{2\\sqrt{21}}{21}',
    hint: 'Usa Pitágoras para hallar el cateto contiguo (√21) y luego divide opuesto entre contiguo.',
    steps: [
      { text: 'Calculamos el cateto contiguo c por Pitágoras:', tex: 'c = \\sqrt{5^2 - 2^2} = \\sqrt{25 - 4} = \\sqrt{21}' },
      { text: 'Calculamos la tangente y racionalizamos el denominador:', tex: '\\tan\\alpha = \\frac{2}{\\sqrt{21}} = \\frac{2\\sqrt{21}}{21} \\approx 0{,}4364' },
    ],
  },
  {
    id: 'rat-a2',
    difficulty: 'avanzado',
    prompt: 'El punto P(2, -√5) pertenece al lado terminal de un ángulo α. Calcula el valor exacto de sec α.',
    promptTex: 'P(2,\\, -\\sqrt{5}) \\implies \\sec\\alpha = \\text{?}',
    expected: 3 / 2,
    expectedTex: '\\frac{3}{2} = 1{,}5',
    hint: 'Recuerda que sec α = 1 / cos α = r / x.',
    steps: [
      { text: 'Calculamos la distancia r del origen al punto P:', tex: 'r = \\sqrt{2^2 + (-\\sqrt{5})^2} = \\sqrt{4 + 5} = \\sqrt{9} = 3' },
      { text: 'La secante es la razón inversa del coseno (r / x):', tex: '\\sec\\alpha = \\frac{1}{\\cos\\alpha} = \\frac{r}{x} = \\frac{3}{2} = 1{,}5' },
    ],
  },
  {
    id: 'rat-a3',
    difficulty: 'avanzado',
    prompt: 'Una rampa recta de 10 m de longitud salva un desnivel vertical de 3 m. Halla la cotangente del ángulo de inclinación α respecto a la horizontal.',
    promptTex: 'h = 10\\text{ m},\\quad \\text{altura} = 3\\text{ m} \\implies \\cot\\alpha = \\text{?}',
    expected: Math.sqrt(91) / 3,
    expectedTex: '\\frac{\\sqrt{91}}{3}',
    hint: 'La cotangente es el cociente entre la proyección horizontal (cateto contiguo) y la altura (cateto opuesto).',
    steps: [
      { text: 'Calculamos la base horizontal b mediante Pitágoras:', tex: 'b = \\sqrt{10^2 - 3^2} = \\sqrt{100 - 9} = \\sqrt{91}\\text{ m}' },
      { text: 'Aplicamos cot α = cateto contiguo / cateto opuesto:', tex: '\\cot\\alpha = \\frac{\\sqrt{91}}{3} \\approx 3{,}1798' },
    ],
  },
];

const QUICK_ANGLES = [0, 30, 45, 60, 90, 120, 150, 210, 240, 315];

export function RatiosSection() {
  const [viewMode, setViewMode] = useState<'circle' | 'triangle'>('circle');
  const [angle, setAngle] = useState<number>(38);
  const [hypotenuse, setHypotenuse] = useState<number>(5);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showReciprocals, setShowReciprocals] = useState<boolean>(false);
  const [dragging, setDragging] = useState<boolean>(false);

  const svgRef = useRef<SVGSVGElement>(null);

  const activeAngle = viewMode === 'triangle' ? Math.min(80, Math.max(10, angle)) : angle;
  const rad = activeAngle * DEG_TO_RAD;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanUndefined = Math.abs(cosVal) < 1e-6;
  const tanVal = tanUndefined ? NaN : sinVal / cosVal;
  const cscUndefined = Math.abs(sinVal) < 1e-6;
  const cscVal = cscUndefined ? NaN : 1 / sinVal;
  const secVal = tanUndefined ? NaN : 1 / cosVal;
  const cotVal = cscUndefined ? NaN : cosVal / sinVal;

  const exactSin = getExactTrigTex('sin', activeAngle);
  const exactCos = getExactTrigTex('cos', activeAngle);
  const exactTan = getExactTrigTex('tan', activeAngle);
  const quadrantInfo = getQuadrantInfo(activeAngle);

  // Unit circle geometry coordinates (sized so |tan α| <= 1.80, e.g. 60°, fits unclipped)
  const SVG_W = 390;
  const SVG_H = 360;
  const CX = 182;
  const CY = 180;
  const R = 92;
  const Y_MIN = 14;
  const Y_MAX = 346;
  const px = CX + R * cosVal;
  const py = CY - R * sinVal;

  // Tangent line x = 1 (CX + R) with exact collinear ray clipping
  const tanX = CX + R;
  const rawTanY = tanUndefined ? CY : CY - R * tanVal;
  const tanInBounds = !tanUndefined && rawTanY >= Y_MIN && rawTanY <= Y_MAX;
  const tanEdgeY = tanVal >= 0 ? Y_MIN : Y_MAX;
  const tanDisplayY = tanInBounds ? rawTanY : tanEdgeY;
  // Exact point where the collinear ray from O through P exits the top/bottom frame
  const rayEndX = tanInBounds
    ? tanX
    : tanUndefined
    ? CX
    : CX + (CY - tanEdgeY) / tanVal;
  const rayEndY = tanInBounds ? rawTanY : tanEdgeY;

  // Angle arc path on unit circle
  const arcR = 24;
  const arcEndX = CX + arcR * cosVal;
  const arcEndY = CY - arcR * sinVal;
  const largeArc = activeAngle > 180 ? 1 : 0;

  const updateAngleFromPointer = (e: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = SVG_W / rect.width;
    const scaleY = SVG_H / rect.height;
    const x = (e.clientX - rect.left) * scaleX - CX;
    const y = CY - (e.clientY - rect.top) * scaleY;
    let deg = Math.round(Math.atan2(y, x) * RAD_TO_DEG);
    if (deg < 0) deg += 360;
    setAngle(deg);
  };

  const handleReset = () => {
    setAngle(38);
    setHypotenuse(5);
    setShowTangent(true);
    setShowReciprocals(false);
  };

  // Right triangle SVG dimensions (scaled smoothly)
  const triScale = 160 / 10;
  const triHypPx = Math.max(70, hypotenuse * triScale + 75);
  const triAdjPx = triHypPx * Math.cos(activeAngle * DEG_TO_RAD);
  const triOppPx = triHypPx * Math.sin(activeAngle * DEG_TO_RAD);
  const triX0 = 195 - triAdjPx / 2;
  const triY0 = 265;
  const triX1 = triX0 + triAdjPx;
  const triY1 = triY0 - triOppPx;

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="space-y-2">
        <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#93a5ff] font-medium">
          Apartado 01 · Definición e interpretación geométrica
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-slate-100">
          Razones trigonométricas
        </h2>
        <p className="text-stone-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Arrastra el punto <span className="font-mono-math font-semibold text-stone-800 dark:text-slate-200">P</span> sobre la circunferencia de radio 1 o desliza el ángulo para observar cómo el seno, el coseno y la tangente aparecen directamente como segmentos geométricos con signo.
        </p>
      </div>

      {/* Main Laboratory Container */}
      <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.10] p-5 sm:p-8 shadow-sm transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column (lg:col-span-7): Interactive SVG + 3 live summary boxes */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm transition-colors duration-300">
              {viewMode === 'circle' ? (
                <svg
                  ref={svgRef}
                  viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                  className="w-full h-auto select-none touch-none cursor-grab active:cursor-grabbing"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragging(true);
                    updateAngleFromPointer(e);
                  }}
                  onPointerMove={(e) => {
                    if (dragging) updateAngleFromPointer(e);
                  }}
                  onPointerUp={() => setDragging(false)}
                  onPointerCancel={() => setDragging(false)}
                  role="img"
                  aria-label={`Circunferencia goniométrica interactiva con ángulo de ${activeAngle} grados`}
                >
                  {/* Subtle coordinate grid */}
                  <g className="stroke-stone-100 dark:stroke-slate-800/80" strokeWidth="1">
                    <line x1={CX - R} y1={Y_MIN} x2={CX - R} y2={Y_MAX} />
                    <line x1={CX + R} y1={Y_MIN} x2={CX + R} y2={Y_MAX} />
                    <line x1="25" y1={CY - R} x2="365" y2={CY - R} />
                    <line x1="25" y1={CY + R} x2="365" y2={CY + R} />
                  </g>

                  {/* Quadrant labels */}
                  <g className="fill-stone-400/70 dark:fill-slate-600 text-[11px] font-mono-math font-semibold">
                    <text x={CX + 52} y={CY - 62}>I</text>
                    <text x={CX - 62} y={CY - 62}>II</text>
                    <text x={CX - 64} y={CY + 72}>III</text>
                    <text x={CX + 50} y={CY + 72}>IV</text>
                  </g>

                  {/* Coordinate axes */}
                  <line x1="24" y1={CY} x2="368" y2={CY} className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.4" />
                  <line x1={CX} y1={Y_MIN} x2={CX} y2={Y_MAX} className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.4" />
                  <text x="360" y={CY - 7} className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">X</text>
                  <text x={CX + 7} y="24" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">Y</text>

                  {/* Unit circle */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={R}
                    fill="none"
                    className="stroke-stone-300 dark:stroke-slate-700"
                    strokeWidth="2"
                  />

                  {/* Tick labels 1, -1 */}
                  <text x={CX + R + 5} y={CY + 14} className="fill-stone-400 dark:fill-slate-500 text-[10px] font-mono-math">1</text>
                  <text x={CX - R - 16} y={CY + 14} className="fill-stone-400 dark:fill-slate-500 text-[10px] font-mono-math">−1</text>
                  <text x={CX - 14} y={CY - R - 4} className="fill-stone-400 dark:fill-slate-500 text-[10px] font-mono-math">1</text>
                  <text x={CX - 20} y={CY + R + 12} className="fill-stone-400 dark:fill-slate-500 text-[10px] font-mono-math">−1</text>

                  {/* Tangent vertical guide line x = 1 */}
                  {showTangent && (
                    <line
                      x1={tanX}
                      y1={Y_MIN}
                      x2={tanX}
                      y2={Y_MAX}
                      className="stroke-emerald-600/35 dark:stroke-emerald-400/35"
                      strokeWidth="1.4"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* True collinear extension ray from origin through P toward tangent line x = 1 */}
                  {showTangent && !tanUndefined && (
                    <line
                      x1={CX}
                      y1={CY}
                      x2={rayEndX}
                      y2={rayEndY}
                      className="stroke-stone-400 dark:stroke-slate-500"
                      strokeWidth="1.3"
                      strokeDasharray="4 3"
                    />
                  )}

                  {/* Tangent segment (emerald) along x = 1 */}
                  {showTangent && !tanUndefined && (
                    <>
                      <line
                        x1={tanX}
                        y1={CY}
                        x2={tanX}
                        y2={tanDisplayY}
                        className="stroke-emerald-700 dark:stroke-emerald-400"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      {tanInBounds ? (
                        <circle
                          cx={tanX}
                          cy={rawTanY}
                          r="3.8"
                          className="fill-emerald-700 dark:fill-emerald-400"
                        />
                      ) : (
                        /* Arrowhead indicating intersection continues beyond vertical frame */
                        <polygon
                          points={
                            tanVal >= 0
                              ? `${tanX},${Y_MIN - 2} ${tanX - 5},${Y_MIN + 8} ${tanX + 5},${Y_MIN + 8}`
                              : `${tanX},${Y_MAX + 2} ${tanX - 5},${Y_MAX - 8} ${tanX + 5},${Y_MAX - 8}`
                          }
                          className="fill-emerald-700 dark:fill-emerald-400"
                        />
                      )}
                      <text
                        x={tanX + 8}
                        y={(CY + tanDisplayY) / 2 + 4}
                        className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono-math font-semibold"
                      >
                        {tanInBounds
                          ? 'tan α'
                          : tanVal >= 0
                          ? 'tan α ↑'
                          : 'tan α ↓'}
                      </text>
                    </>
                  )}

                  {/* Shaded right triangle inside circle */}
                  <polygon
                    points={`${CX},${CY} ${px},${CY} ${px},${py}`}
                    className="fill-[#1c2b8c]/8 dark:fill-[#6b80ff]/12"
                  />

                  {/* Angle arc */}
                  {activeAngle > 0 && activeAngle < 360 && (
                    <path
                      d={`M ${CX + arcR} ${CY} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX} ${arcEndY}`}
                      fill="none"
                      className="stroke-amber-600 dark:stroke-amber-400"
                      strokeWidth="2.2"
                    />
                  )}
                  {activeAngle === 360 && (
                    <circle
                      cx={CX}
                      cy={CY}
                      r={arcR}
                      fill="none"
                      className="stroke-amber-600 dark:stroke-amber-400"
                      strokeWidth="2.2"
                    />
                  )}

                  {/* Cosine horizontal segment (theme indigo) */}
                  <line
                    x1={CX}
                    y1={CY}
                    x2={px}
                    y2={CY}
                    className="stroke-[#1c2b8c] dark:stroke-[#6b80ff]"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />

                  {/* Sine vertical segment (crimson/rose) */}
                  <line
                    x1={px}
                    y1={CY}
                    x2={px}
                    y2={py}
                    className="stroke-rose-700 dark:stroke-rose-400"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />

                  {/* Radius r = 1 */}
                  <line
                    x1={CX}
                    y1={CY}
                    x2={px}
                    y2={py}
                    className="stroke-stone-800 dark:stroke-slate-200"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Labels for cos and sin */}
                  {Math.abs(cosVal) > 0.22 && (
                    <text
                      x={(CX + px) / 2}
                      y={sinVal >= 0 ? CY + 16 : CY - 8}
                      textAnchor="middle"
                      className="fill-[#1c2b8c] dark:fill-[#8ea1ff] text-[11px] font-mono-math font-semibold"
                    >
                      cos α
                    </text>
                  )}
                  {Math.abs(sinVal) > 0.2 && (
                    <text
                      x={cosVal >= 0 ? px + 8 : px - 8}
                      y={(CY + py) / 2 + 4}
                      textAnchor={cosVal >= 0 ? 'start' : 'end'}
                      className="fill-rose-700 dark:fill-rose-400 text-[11px] font-mono-math font-semibold"
                    >
                      sen α
                    </text>
                  )}

                  {/* Draggable Point P */}
                  <circle
                    cx={px}
                    cy={py}
                    r="11"
                    className="fill-[#1c2b8c]/15 dark:fill-[#6b80ff]/25"
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r="5.5"
                    className="fill-[#1c2b8c] dark:fill-[#8ea1ff] stroke-white dark:stroke-slate-900"
                    strokeWidth="2"
                  />

                  {/* Coordinate callout */}
                  <text
                    x="14"
                    y="24"
                    className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math"
                  >
                    r = 1 · {quadrantInfo.label}
                  </text>
                  <text
                    x="14"
                    y="348"
                    className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math"
                  >
                    P({formatDecimal(cosVal, 2)}; {formatDecimal(sinVal, 2)})
                  </text>
                </svg>
              ) : (
                /* Right Triangle Similarity Mode */
                <svg
                  viewBox="0 0 390 330"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label={`Triángulo rectángulo con ángulo de ${activeAngle} grados e hipotenusa ${hypotenuse}`}
                >
                  <polygon
                    points={`${triX0},${triY0} ${triX1},${triY0} ${triX1},${triY1}`}
                    className="fill-[#1c2b8c]/7 dark:fill-[#6b80ff]/12"
                  />
                  {/* Right angle marker */}
                  <polyline
                    points={`${triX1 - 14},${triY0} ${triX1 - 14},${triY0 - 14} ${triX1},${triY0 - 14}`}
                    fill="none"
                    className="stroke-stone-500 dark:stroke-slate-400"
                    strokeWidth="1.6"
                  />
                  {/* Angle arc */}
                  <path
                    d={`M ${triX0 + 34} ${triY0} A 34 34 0 0 0 ${triX0 + 34 * Math.cos(rad)} ${triY0 - 34 * Math.sin(rad)}`}
                    fill="none"
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="2.2"
                  />
                  <text
                    x={triX0 + 42}
                    y={triY0 - 10}
                    className="fill-amber-700 dark:fill-amber-400 text-[12px] font-mono-math font-semibold"
                  >
                    {activeAngle}°
                  </text>
                  {/* Sides */}
                  <line
                    x1={triX0}
                    y1={triY0}
                    x2={triX1}
                    y2={triY0}
                    className="stroke-[#1c2b8c] dark:stroke-[#6b80ff]"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1={triX1}
                    y1={triY0}
                    x2={triX1}
                    y2={triY1}
                    className="stroke-rose-700 dark:stroke-rose-400"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1={triX0}
                    y1={triY0}
                    x2={triX1}
                    y2={triY1}
                    className="stroke-stone-800 dark:stroke-slate-200"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  {/* Dynamic side measurements */}
                  <text
                    x={(triX0 + triX1) / 2}
                    y={triY0 + 22}
                    textAnchor="middle"
                    className="fill-[#1c2b8c] dark:fill-[#8ea1ff] text-[12px] font-mono-math font-semibold"
                  >
                    contiguo = {formatDecimal(hypotenuse * cosVal, 2)}
                  </text>
                  <text
                    x={triX1 + 10}
                    y={(triY0 + triY1) / 2 + 4}
                    textAnchor="start"
                    className="fill-rose-700 dark:fill-rose-400 text-[12px] font-mono-math font-semibold"
                  >
                    opuesto = {formatDecimal(hypotenuse * sinVal, 2)}
                  </text>
                  <text
                    x={(triX0 + triX1) / 2 - 14}
                    y={(triY0 + triY1) / 2 - 12}
                    textAnchor="end"
                    className="fill-stone-800 dark:fill-slate-200 text-[12px] font-mono-math font-semibold"
                  >
                    h = {formatDecimal(hypotenuse, 1)}
                  </text>
                  <text
                    x="14"
                    y="24"
                    className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math"
                  >
                    Cambia h: los lados crecen, pero las razones no cambian
                  </text>
                </svg>
              )}
            </div>

            {/* 3 Live Real-Time Summary Cards */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                  Seno (y)
                </p>
                <p className="font-mono-math text-base sm:text-lg font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
                  {formatDecimal(sinVal, 4)}
                </p>
                {exactSin && (
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    Exacto: <MathFormula tex={exactSin} />
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                <p className="text-xs font-semibold text-[#1c2b8c] dark:text-[#8ea1ff]">
                  Coseno (x)
                </p>
                <p className="font-mono-math text-base sm:text-lg font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
                  {formatDecimal(cosVal, 4)}
                </p>
                {exactCos && (
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    Exacto: <MathFormula tex={exactCos} />
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Tangente (y/x)
                </p>
                <p className="font-mono-math text-base sm:text-lg font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
                  {tanUndefined ? 'No existe' : formatDecimal(tanVal, 4)}
                </p>
                {exactTan && (
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    Exacto: <MathFormula tex={exactTan} />
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (lg:col-span-5): Controls Panel */}
          <div className="lg:col-span-5 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
                Controles del laboratorio
              </h3>
              <button
                type="button"
                onClick={handleReset}
                title="Reiniciar parámetros"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            {/* View mode toggle */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                Representación geométrica
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setViewMode('circle')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'circle'
                      ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                      : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  Circunferencia (r = 1)
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('triangle')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'triangle'
                      ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                      : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  Triángulo rectángulo
                </button>
              </div>
            </div>

            {/* Angle slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="ratio-angle-slider" className="font-medium text-stone-700 dark:text-slate-300">
                  Ángulo α
                </label>
                <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">
                  {activeAngle}° · <MathFormula tex={formatAngleRadiansTex(activeAngle)} />
                </span>
              </div>
              <input
                id="ratio-angle-slider"
                type="range"
                min={viewMode === 'triangle' ? 10 : 0}
                max={viewMode === 'triangle' ? 80 : 360}
                step={1}
                value={activeAngle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full trig-slider cursor-pointer"
              />
            </div>

            {/* Hypotenuse slider in triangle mode */}
            {viewMode === 'triangle' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="ratio-hyp-slider" className="font-medium text-stone-700 dark:text-slate-300">
                    Hipotenusa h (escala)
                  </label>
                  <span className="font-mono-math font-semibold text-stone-800 dark:text-slate-200">
                    {formatDecimal(hypotenuse, 1)} u
                  </span>
                </div>
                <input
                  id="ratio-hyp-slider"
                  type="range"
                  min={1}
                  max={10}
                  step={0.5}
                  value={hypotenuse}
                  onChange={(e) => setHypotenuse(Number(e.target.value))}
                  className="w-full trig-slider cursor-pointer"
                />
              </div>
            )}

            {/* Quick angle buttons */}
            {viewMode === 'circle' && (
              <div className="space-y-2">
                <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                  Ángulos rápidos
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {QUICK_ANGLES.map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setAngle(deg)}
                      className={`py-1.5 rounded-lg text-xs font-mono-math font-medium border transition-colors cursor-pointer ${
                        activeAngle === deg
                          ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white border-[#1c2b8c] dark:border-[#354bc4]'
                          : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Display toggles */}
            <div className="space-y-2.5 pt-2 border-t border-stone-200/80 dark:border-slate-800">
              {viewMode === 'circle' && (
                <label className="flex items-center justify-between gap-3 text-sm text-stone-700 dark:text-slate-300 cursor-pointer">
                  <span>Mostrar recta tangente (x = 1)</span>
                  <input
                    type="checkbox"
                    checked={showTangent}
                    onChange={(e) => setShowTangent(e.target.checked)}
                    className="w-4 h-4 accent-[#1c2b8c] cursor-pointer"
                  />
                </label>
              )}
              <label className="flex items-center justify-between gap-3 text-sm text-stone-700 dark:text-slate-300 cursor-pointer">
                <span>Mostrar razones inversas (csc, sec, cot)</span>
                <input
                  type="checkbox"
                  checked={showReciprocals}
                  onChange={(e) => setShowReciprocals(e.target.checked)}
                  className="w-4 h-4 accent-[#1c2b8c] cursor-pointer"
                />
              </label>
            </div>

            {/* Reciprocal ratios live block */}
            {showReciprocals && (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-stone-200/80 dark:border-slate-800">
                <div className="p-2.5 rounded-lg bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/70 dark:border-slate-800">
                  <div className="text-[11px] text-stone-500 dark:text-slate-400">
                    <MathFormula tex="\csc\alpha" />
                  </div>
                  <div className="font-mono-math text-xs font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
                    {cscUndefined ? 'No existe' : formatDecimal(cscVal, 3)}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/70 dark:border-slate-800">
                  <div className="text-[11px] text-stone-500 dark:text-slate-400">
                    <MathFormula tex="\sec\alpha" />
                  </div>
                  <div className="font-mono-math text-xs font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
                    {tanUndefined ? 'No existe' : formatDecimal(secVal, 3)}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/70 dark:border-slate-800">
                  <div className="text-[11px] text-stone-500 dark:text-slate-400">
                    <MathFormula tex="\cot\alpha" />
                  </div>
                  <div className="font-mono-math text-xs font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
                    {cscUndefined ? 'No existe' : formatDecimal(cotVal, 3)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Brief Explanation + Step-by-Step Worked Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
            Interpretación geométrica y definiciones
          </h3>
          <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
            En un triángulo rectángulo, las razones dependen solo del ángulo <MathFormula tex="\alpha" /> (por semejanza de triángulos). Al llevar ese ángulo a la <strong>circunferencia goniométrica</strong> de radio <MathFormula tex="r = 1" />, la hipotenusa vale 1 y las razones coinciden directamente con las coordenadas del punto <MathFormula tex="P(x, y)" />:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/70 dark:border-slate-800">
              <MathFormula tex="\sin\alpha = \frac{\text{op.}}{\text{hip.}} = y" />
            </div>
            <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/70 dark:border-slate-800">
              <MathFormula tex="\cos\alpha = \frac{\text{cont.}}{\text{hip.}} = x" />
            </div>
            <div className="p-3 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/70 dark:border-slate-800">
              <MathFormula tex="\tan\alpha = \frac{\text{op.}}{\text{cont.}} = \frac{y}{x}" />
            </div>
          </div>

          <div className="overflow-x-auto pt-1">
            <table className="w-full text-xs text-center border-collapse">
              <thead>
                <tr className="border-b border-stone-200 dark:border-slate-800 text-stone-500 dark:text-slate-400">
                  <th className="py-2 text-left font-semibold">Signos por cuadrante</th>
                  <th className="py-2 font-mono-math">I (0°–90°)</th>
                  <th className="py-2 font-mono-math">II (90°–180°)</th>
                  <th className="py-2 font-mono-math">III (180°–270°)</th>
                  <th className="py-2 font-mono-math">IV (270°–360°)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800/70 font-mono-math">
                <tr>
                  <td className="py-2 text-left font-sans font-semibold text-rose-700 dark:text-rose-400">Seno (y)</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">+</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">+</td>
                  <td className="py-2 text-rose-700 dark:text-rose-400">−</td>
                  <td className="py-2 text-rose-700 dark:text-rose-400">−</td>
                </tr>
                <tr>
                  <td className="py-2 text-left font-sans font-semibold text-[#1c2b8c] dark:text-[#8ea1ff]">Coseno (x)</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">+</td>
                  <td className="py-2 text-rose-700 dark:text-rose-400">−</td>
                  <td className="py-2 text-rose-700 dark:text-rose-400">−</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">+</td>
                </tr>
                <tr>
                  <td className="py-2 text-left font-sans font-semibold text-emerald-700 dark:text-emerald-400">Tangente (y/x)</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">+</td>
                  <td className="py-2 text-rose-700 dark:text-rose-400">−</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">+</td>
                  <td className="py-2 text-rose-700 dark:text-rose-400">−</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Worked Step-by-Step Example */}
        <div className="lg:col-span-6 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
            Ejemplo resuelto paso a paso
          </h3>
          <p className="text-sm text-stone-700 dark:text-slate-300">
            El lado terminal de un ángulo <MathFormula tex="\alpha" /> pasa por el punto <MathFormula tex="P(-4,\, 3)" />. Calcula <MathFormula tex="\sin\alpha" />, <MathFormula tex="\cos\alpha" /> y <MathFormula tex="\tan\alpha" />.
          </p>
          <ol className="space-y-3 text-sm text-stone-700 dark:text-slate-300">
            <li className="space-y-1">
              <p>
                <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff] mr-1.5">1.</span>
                Calculamos la distancia <MathFormula tex="r" /> desde el origen hasta <MathFormula tex="P" />:
              </p>
              <div className="pl-5">
                <MathFormula tex="r = \sqrt{(-4)^2 + 3^2} = \sqrt{16 + 9} = \sqrt{25} = 5" />
              </div>
            </li>
            <li className="space-y-1">
              <p>
                <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff] mr-1.5">2.</span>
                Como <MathFormula tex="x = -4 < 0" /> e <MathFormula tex="y = 3 > 0" />, el ángulo pertenece al <strong>II cuadrante</strong>. Aplicamos las definiciones:
              </p>
              <div className="pl-5 flex flex-wrap gap-x-5 gap-y-2">
                <MathFormula tex="\sin\alpha = \frac{3}{5}" />
                <MathFormula tex="\cos\alpha = -\frac{4}{5}" />
                <MathFormula tex="\tan\alpha = \frac{3}{-4} = -\frac{3}{4}" />
              </div>
            </li>
            <li className="text-xs text-stone-500 dark:text-slate-400">
              Observa cómo los signos coinciden con la tabla del II cuadrante: seno positivo, coseno y tangente negativos.
            </li>
          </ol>
        </div>
      </div>

      {/* Practice Exercises */}
      <ExerciseCard
        title="Practica: Razones trigonométricas"
        subtitle="Elige el nivel de dificultad y calcula el valor exacto de la razón pedida."
        exercises={RATIOS_EXERCISES}
      />
    </div>
  );
}
