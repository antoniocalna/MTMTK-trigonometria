import { useState } from 'react';
import { RotateCcw, CheckCircle2, XCircle, Calculator, Sparkles } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import { MathInput } from '../MathInput';
import { ExerciseCard, type ExerciseItem } from '../ExerciseCard';
import {
  DEG_TO_RAD,
  checkMathAnswer,
  formatBestExactOrDecimalTex,
  formatDecimal,
  parseMathInput,
} from '../../utils/mathParser';

type IdentityProofId = 'fundamental' | 'tangent' | 'secant' | 'cosecant';
type KnownRatio = 'sin' | 'cos' | 'tan' | 'csc' | 'sec' | 'cot';
type QuadrantNum = 1 | 2 | 3 | 4;

const RATIO_META: { id: KnownRatio; label: string; tex: string; example: string }[] = [
  { id: 'sin', label: 'sen α', tex: '\\sin\\alpha', example: '3/5' },
  { id: 'cos', label: 'cos α', tex: '\\cos\\alpha', example: '-4/5' },
  { id: 'tan', label: 'tan α', tex: '\\tan\\alpha', example: '-3/4' },
  { id: 'csc', label: 'cosec α', tex: '\\operatorname{cosec}\\alpha', example: '5/3' },
  { id: 'sec', label: 'sec α', tex: '\\sec\\alpha', example: '-5/4' },
  { id: 'cot', label: 'cotg α', tex: '\\operatorname{cotg}\\alpha', example: '-4/3' },
];

const IDENTITIES_EXERCISES: ExerciseItem[] = [
  {
    id: 'id-b1',
    difficulty: 'basico',
    prompt: 'Sabiendo que sen α = 3/5 y que α pertenece al primer cuadrante, calcula el valor exacto de cos α.',
    promptTex: '\\sin\\alpha = \\frac{3}{5},\\quad \\alpha \\in \\text{I C} \\implies \\cos\\alpha = \\text{?}',
    expected: 4 / 5,
    expectedTex: '\\frac{4}{5} = 0{,}8',
    hint: 'Aplica la relación fundamental sen²α + cos²α = 1 y elige la raíz positiva en el primer cuadrante.',
    steps: [
      { text: 'Despejamos cos²α de la relación fundamental:', tex: '\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}' },
      { text: 'Al estar α en el I cuadrante, el coseno es positivo:', tex: '\\cos\\alpha = +\\sqrt{\\frac{16}{25}} = \\frac{4}{5}' },
    ],
  },
  {
    id: 'id-b2',
    difficulty: 'basico',
    prompt: 'Si cos α = 5/13 con α en el primer cuadrante, calcula tan α.',
    promptTex: '\\cos\\alpha = \\frac{5}{13},\\quad \\alpha \\in \\text{I C} \\implies \\tan\\alpha = \\text{?}',
    expected: 12 / 5,
    expectedTex: '\\frac{12}{5} = 2{,}4',
    hint: 'Primero calcula sen α usando sen²α + cos²α = 1, y después divide sen α / cos α.',
    steps: [
      { text: 'Calculamos sen α con la relación fundamental:', tex: '\\sin\\alpha = +\\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = \\sqrt{\\frac{144}{169}} = \\frac{12}{13}' },
      { text: 'Obtenemos la tangente como cociente:', tex: '\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{12/13}{5/13} = \\frac{12}{5}' },
    ],
  },
  {
    id: 'id-b3',
    difficulty: 'basico',
    prompt: 'Conociendo que sen α = 1/2 y cos α = √3/2, halla el valor exacto de tan α.',
    promptTex: '\\sin\\alpha = \\frac{1}{2},\\quad \\cos\\alpha = \\frac{\\sqrt{3}}{2} \\implies \\tan\\alpha = \\text{?}',
    expected: Math.sqrt(3) / 3,
    expectedTex: '\\frac{\\sqrt{3}}{3}',
    hint: 'Divide el seno entre el coseno y racionaliza la raíz del denominador.',
    steps: [
      { text: 'Usamos la definición de tangente como cociente:', tex: '\\tan\\alpha = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}}' },
      { text: 'Racionalizamos multiplicando numerador y denominador por √3:', tex: '\\tan\\alpha = \\frac{\\sqrt{3}}{3}' },
    ],
  },
  {
    id: 'id-m1',
    difficulty: 'intermedio',
    prompt: 'Sabiendo que sen α = 4/5 y que α pertenece al segundo cuadrante (90° < α < 180°), calcula cos α.',
    promptTex: '\\sin\\alpha = \\frac{4}{5},\\quad \\alpha \\in \\text{II C} \\implies \\cos\\alpha = \\text{?}',
    expected: -3 / 5,
    expectedTex: '-\\frac{3}{5} = -0{,}6',
    hint: 'En el segundo cuadrante la coordenada x es negativa, por lo que cos α debe llevar signo menos.',
    steps: [
      { text: 'Aplicamos la relación fundamental:', tex: '\\cos^2\\alpha = 1 - \\left(\\frac{4}{5}\\right)^2 = 1 - \\frac{16}{25} = \\frac{9}{25}' },
      { text: 'Como α ∈ II cuadrante, elegimos el signo negativo:', tex: '\\cos\\alpha = -\\sqrt{\\frac{9}{25}} = -\\frac{3}{5}' },
    ],
  },
  {
    id: 'id-m2',
    difficulty: 'intermedio',
    prompt: 'Si cos α = -8/17 y α está en el tercer cuadrante, halla el valor exacto de tan α.',
    promptTex: '\\cos\\alpha = -\\frac{8}{17},\\quad \\alpha \\in \\text{III C} \\implies \\tan\\alpha = \\text{?}',
    expected: 15 / 8,
    expectedTex: '\\frac{15}{8} = 1{,}875',
    hint: 'En el tercer cuadrante tanto sen α como cos α son negativos, así que tan α resulta positiva.',
    steps: [
      { text: 'Calculamos sen α con signo negativo (III cuadrante):', tex: '\\sin\\alpha = -\\sqrt{1 - \\left(-\\frac{8}{17}\\right)^2} = -\\sqrt{\\frac{225}{289}} = -\\frac{15}{17}' },
      { text: 'Dividimos seno entre coseno:', tex: '\\tan\\alpha = \\frac{-15/17}{-8/17} = \\frac{15}{8}' },
    ],
  },
  {
    id: 'id-m3',
    difficulty: 'intermedio',
    prompt: 'Sabiendo que cos α = 1/3 y α pertenece al cuarto cuadrante, calcula sen α.',
    promptTex: '\\cos\\alpha = \\frac{1}{3},\\quad \\alpha \\in \\text{IV C} \\implies \\sin\\alpha = \\text{?}',
    expected: (-2 * Math.sqrt(2)) / 3,
    expectedTex: '-\\frac{2\\sqrt{2}}{3}',
    hint: 'En el cuarto cuadrante el seno es negativo; simplifica √8 = 2√2.',
    steps: [
      { text: 'Despejamos sen²α:', tex: '\\sin^2\\alpha = 1 - \\left(\\frac{1}{3}\\right)^2 = 1 - \\frac{1}{9} = \\frac{8}{9}' },
      { text: 'Tomamos la raíz negativa (IV cuadrante) y extraemos factores:', tex: '\\sin\\alpha = -\\frac{\\sqrt{8}}{3} = -\\frac{2\\sqrt{2}}{3}' },
    ],
  },
  {
    id: 'id-a1',
    difficulty: 'avanzado',
    prompt: 'Sabiendo que tan α = 2 y que α está en el tercer cuadrante, calcula el valor exacto de cos α.',
    promptTex: '\\tan\\alpha = 2,\\quad \\alpha \\in \\text{III C} \\implies \\cos\\alpha = \\text{?}',
    expected: -1 / Math.sqrt(5),
    expectedTex: '-\\frac{\\sqrt{5}}{5}',
    hint: 'Usa la relación 1 + tan²α = 1 / cos²α y selecciona el signo negativo del tercer cuadrante.',
    steps: [
      { text: 'Sustituimos tan α = 2 en la identidad secante-tangente:', tex: '1 + 2^2 = \\frac{1}{\\cos^2\\alpha} \\implies 5 = \\frac{1}{\\cos^2\\alpha} \\implies \\cos^2\\alpha = \\frac{1}{5}' },
      { text: 'Como α está en el III cuadrante, cos α < 0. Racionalizamos:', tex: '\\cos\\alpha = -\\frac{1}{\\sqrt{5}} = -\\frac{\\sqrt{5}}{5}' },
    ],
  },
  {
    id: 'id-a2',
    difficulty: 'avanzado',
    prompt: 'Conociendo que tan α = -3/4 y α pertenece al segundo cuadrante, determina sen α.',
    promptTex: '\\tan\\alpha = -\\frac{3}{4},\\quad \\alpha \\in \\text{II C} \\implies \\sin\\alpha = \\text{?}',
    expected: 3 / 5,
    expectedTex: '\\frac{3}{5} = 0{,}6',
    hint: 'Halla primero cos α con 1 + tan²α = 1/cos²α (negativo en II C) y luego sen α = tan α · cos α.',
    steps: [
      { text: 'Calculamos cos²α usando 1 + tan²α = 1/cos²α:', tex: '1 + \\left(-\\frac{3}{4}\\right)^2 = 1 + \\frac{9}{16} = \\frac{25}{16} = \\frac{1}{\\cos^2\\alpha} \\implies \\cos^2\\alpha = \\frac{16}{25}' },
      { text: 'En el II cuadrante cos α < 0:', tex: '\\cos\\alpha = -\\frac{4}{5}' },
      { text: 'Multiplicamos por la tangente para hallar sen α:', tex: '\\sin\\alpha = \\tan\\alpha \\cdot \\cos\\alpha = \\left(-\\frac{3}{4}\\right)\\left(-\\frac{4}{5}\\right) = \\frac{3}{5}' },
    ],
  },
  {
    id: 'id-a3',
    difficulty: 'avanzado',
    prompt: 'Sabiendo que tan α = -√3 y α pertenece al cuarto cuadrante, calcula el valor exacto de sen α.',
    promptTex: '\\tan\\alpha = -\\sqrt{3},\\quad \\alpha \\in \\text{IV C} \\implies \\sin\\alpha = \\text{?}',
    expected: -Math.sqrt(3) / 2,
    expectedTex: '-\\frac{\\sqrt{3}}{2}',
    hint: 'Calcula 1 + tan²α = 4 para deducir cos α = +1/2 (IV cuadrante) y luego sen α = tan α · cos α.',
    steps: [
      { text: 'Aplicamos 1 + tan²α = 1/cos²α:', tex: '1 + (-\\sqrt{3})^2 = 1 + 3 = 4 = \\frac{1}{\\cos^2\\alpha} \\implies \\cos^2\\alpha = \\frac{1}{4}' },
      { text: 'En el IV cuadrante el coseno es positivo:', tex: '\\cos\\alpha = \\frac{1}{2}' },
      { text: 'Hallamos el seno:', tex: '\\sin\\alpha = \\tan\\alpha \\cdot \\cos\\alpha = (-\\sqrt{3})\\cdot\\frac{1}{2} = -\\frac{\\sqrt{3}}{2}' },
    ],
  },
];

interface SolverResult {
  sin: number;
  cos: number;
  tan: number;
  csc: number;
  sec: number;
  cot: number;
  steps: { text: string; tex: string }[];
}

function solveFromOneRatio(
  known: KnownRatio,
  val: number,
  quadrant: QuadrantNum
): { error?: string; result?: SolverResult } {
  const sinSign = quadrant === 1 || quadrant === 2 ? 1 : -1;
  const cosSign = quadrant === 1 || quadrant === 4 ? 1 : -1;
  const tanSign = quadrant === 1 || quadrant === 3 ? 1 : -1;

  if (known === 'sin') {
    if (Math.abs(val) > 1 + 1e-9) {
      return { error: 'El seno de un ángulo real siempre está comprendido entre −1 y 1.' };
    }
    if (Math.abs(val) > 1e-6 && Math.sign(val) !== sinSign) {
      return {
        error: `En el cuadrante ${quadrant}, el seno debe ser ${sinSign > 0 ? 'positivo (> 0)' : 'negativo (< 0)'}. Cambia el cuadrante o el signo.`,
      };
    }
    const clampedSin = Math.max(-1, Math.min(1, val));
    const cosAbs = Math.sqrt(Math.max(0, 1 - clampedSin * clampedSin));
    const cos = cosSign * cosAbs;
    const tan = Math.abs(cos) < 1e-9 ? NaN : clampedSin / cos;

    const sinTex = formatBestExactOrDecimalTex(clampedSin);
    const cosTex = formatBestExactOrDecimalTex(cos);
    const tanTex = formatBestExactOrDecimalTex(tan);

    return {
      result: {
        sin: clampedSin,
        cos,
        tan,
        csc: Math.abs(clampedSin) < 1e-9 ? NaN : 1 / clampedSin,
        sec: Math.abs(cos) < 1e-9 ? NaN : 1 / cos,
        cot: Math.abs(clampedSin) < 1e-9 ? NaN : cos / clampedSin,
        steps: [
          {
            text: `Aplicamos la relación fundamental con el signo del cuadrante ${quadrant} (${cosSign > 0 ? '+' : '−'} para el coseno):`,
            tex: `\\cos\\alpha = ${cosSign > 0 ? '+' : '-'}\\sqrt{1 - (${sinTex})^2} = ${cosTex}`,
          },
          {
            text: 'Calculamos la tangente mediante el cociente seno entre coseno:',
            tex: `\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{${sinTex}}{${cosTex}} = ${tanTex}`,
          },
        ],
      },
    };
  }

  if (known === 'cos') {
    if (Math.abs(val) > 1 + 1e-9) {
      return { error: 'El coseno de un ángulo real siempre está comprendido entre −1 y 1.' };
    }
    if (Math.abs(val) > 1e-6 && Math.sign(val) !== cosSign) {
      return {
        error: `En el cuadrante ${quadrant}, el coseno debe ser ${cosSign > 0 ? 'positivo (> 0)' : 'negativo (< 0)'}. Cambia el cuadrante o el signo.`,
      };
    }
    const clampedCos = Math.max(-1, Math.min(1, val));
    const sinAbs = Math.sqrt(Math.max(0, 1 - clampedCos * clampedCos));
    const sin = sinSign * sinAbs;
    const tan = Math.abs(clampedCos) < 1e-9 ? NaN : sin / clampedCos;

    const sinTex = formatBestExactOrDecimalTex(sin);
    const cosTex = formatBestExactOrDecimalTex(clampedCos);
    const tanTex = formatBestExactOrDecimalTex(tan);

    return {
      result: {
        sin,
        cos: clampedCos,
        tan,
        csc: Math.abs(sin) < 1e-9 ? NaN : 1 / sin,
        sec: Math.abs(clampedCos) < 1e-9 ? NaN : 1 / clampedCos,
        cot: Math.abs(sin) < 1e-9 ? NaN : clampedCos / sin,
        steps: [
          {
            text: `Despejamos el seno de la relación fundamental con signo del cuadrante ${quadrant} (${sinSign > 0 ? '+' : '−'}):`,
            tex: `\\sin\\alpha = ${sinSign > 0 ? '+' : '-'}\\sqrt{1 - (${cosTex})^2} = ${sinTex}`,
          },
          {
            text: 'Obtenemos la tangente dividiendo seno entre coseno:',
            tex: `\\tan\\alpha = \\frac{${sinTex}}{${cosTex}} = ${tanTex}`,
          },
        ],
      },
    };
  }

  if (known === 'tan') {
    if (Math.abs(val) > 1e-6 && Math.sign(val) !== tanSign) {
      return {
        error: `En el cuadrante ${quadrant}, la tangente debe ser ${tanSign > 0 ? 'positiva (> 0)' : 'negativa (< 0)'}. Cambia el cuadrante o el signo.`,
      };
    }
    const cosAbs = 1 / Math.sqrt(1 + val * val);
    const cos = cosSign * cosAbs;
    const sin = val * cos;

    const tanTex = formatBestExactOrDecimalTex(val);
    const cosTex = formatBestExactOrDecimalTex(cos);
    const sinTex = formatBestExactOrDecimalTex(sin);

    return {
      result: {
        sin,
        cos,
        tan: val,
        csc: Math.abs(sin) < 1e-9 ? NaN : 1 / sin,
        sec: 1 / cos,
        cot: Math.abs(val) < 1e-9 ? NaN : 1 / val,
        steps: [
          {
            text: `Usamos la relación con la secante (1 + tan²α = sec²α = 1/cos²α) con signo del cuadrante ${quadrant}:`,
            tex: `\\cos\\alpha = ${cosSign > 0 ? '+' : '-'}\\frac{1}{\\sqrt{1 + (${tanTex})^2}} = ${cosTex}`,
          },
          {
            text: 'Despejamos el seno a partir de tan α = sen α / cos α:',
            tex: `\\sin\\alpha = \\tan\\alpha \\cdot \\cos\\alpha = (${tanTex})\\cdot(${cosTex}) = ${sinTex}`,
          },
        ],
      },
    };
  }

  if (known === 'csc') {
    if (Math.abs(val) < 1 - 1e-9) {
      return {
        error: 'La cosecante de un ángulo real cumple siempre |cosec α| ≥ 1 (no puede estar entre −1 y 1).',
      };
    }
    if (Math.sign(val) !== sinSign) {
      return {
        error: `En el cuadrante ${quadrant}, la cosecante tiene el mismo signo que el seno y debe ser ${sinSign > 0 ? 'positiva (> 0)' : 'negativa (< 0)'}.`,
      };
    }
    const sin = 1 / val;
    const cosAbs = Math.sqrt(Math.max(0, 1 - sin * sin));
    const cos = cosSign * cosAbs;
    const tan = Math.abs(cos) < 1e-9 ? NaN : sin / cos;

    const cscTex = formatBestExactOrDecimalTex(val);
    const sinTex = formatBestExactOrDecimalTex(sin);
    const cosTex = formatBestExactOrDecimalTex(cos);
    const tanTex = formatBestExactOrDecimalTex(tan);

    return {
      result: {
        sin,
        cos,
        tan,
        csc: val,
        sec: Math.abs(cos) < 1e-9 ? NaN : 1 / cos,
        cot: cos / sin,
        steps: [
          {
            text: 'Obtenemos el seno como la razón inversa de la cosecante:',
            tex: `\\sin\\alpha = \\frac{1}{\\operatorname{cosec}\\alpha} = \\frac{1}{${cscTex}} = ${sinTex}`,
          },
          {
            text: `Aplicamos la relación fundamental con el signo del coseno en el cuadrante ${quadrant}:`,
            tex: `\\cos\\alpha = ${cosSign > 0 ? '+' : '-'}\\sqrt{1 - (${sinTex})^2} = ${cosTex}`,
          },
          {
            text: 'Calculamos la tangente y el resto de inversas:',
            tex: `\\tan\\alpha = \\frac{${sinTex}}{${cosTex}} = ${tanTex}`,
          },
        ],
      },
    };
  }

  if (known === 'sec') {
    if (Math.abs(val) < 1 - 1e-9) {
      return {
        error: 'La secante de un ángulo real cumple siempre |sec α| ≥ 1 (no puede estar entre −1 y 1).',
      };
    }
    if (Math.sign(val) !== cosSign) {
      return {
        error: `En el cuadrante ${quadrant}, la secante tiene el mismo signo que el coseno y debe ser ${cosSign > 0 ? 'positiva (> 0)' : 'negativa (< 0)'}.`,
      };
    }
    const cos = 1 / val;
    const sinAbs = Math.sqrt(Math.max(0, 1 - cos * cos));
    const sin = sinSign * sinAbs;
    const tan = sin / cos;

    const secTex = formatBestExactOrDecimalTex(val);
    const cosTex = formatBestExactOrDecimalTex(cos);
    const sinTex = formatBestExactOrDecimalTex(sin);
    const tanTex = formatBestExactOrDecimalTex(tan);

    return {
      result: {
        sin,
        cos,
        tan,
        csc: Math.abs(sin) < 1e-9 ? NaN : 1 / sin,
        sec: val,
        cot: Math.abs(sin) < 1e-9 ? NaN : cos / sin,
        steps: [
          {
            text: 'Obtenemos el coseno como la razón inversa de la secante:',
            tex: `\\cos\\alpha = \\frac{1}{\\sec\\alpha} = \\frac{1}{${secTex}} = ${cosTex}`,
          },
          {
            text: `Despejamos el seno con la relación fundamental y el signo del cuadrante ${quadrant}:`,
            tex: `\\sin\\alpha = ${sinSign > 0 ? '+' : '-'}\\sqrt{1 - (${cosTex})^2} = ${sinTex}`,
          },
          {
            text: 'Calculamos la tangente:',
            tex: `\\tan\\alpha = \\frac{${sinTex}}{${cosTex}} = ${tanTex}`,
          },
        ],
      },
    };
  }

  // known === 'cot'
  if (Math.abs(val) > 1e-6 && Math.sign(val) !== tanSign) {
    return {
      error: `En el cuadrante ${quadrant}, la cotangente tiene el mismo signo que la tangente y debe ser ${tanSign > 0 ? 'positiva (> 0)' : 'negativa (< 0)'}.`,
    };
  }
  const sinAbs = 1 / Math.sqrt(1 + val * val);
  const sin = sinSign * sinAbs;
  const cos = val * sin;
  const tan = Math.abs(val) < 1e-9 ? NaN : 1 / val;

  const cotTex = formatBestExactOrDecimalTex(val);
  const sinTex = formatBestExactOrDecimalTex(sin);
  const cosTex = formatBestExactOrDecimalTex(cos);
  const tanTex = formatBestExactOrDecimalTex(tan);

  return {
    result: {
      sin,
      cos,
      tan,
      csc: 1 / sin,
      sec: Math.abs(cos) < 1e-9 ? NaN : 1 / cos,
      cot: val,
      steps: [
        {
          text: `Usamos la relación con la cosecante (1 + cotg²α = cosec²α = 1/sen²α) con el signo del cuadrante ${quadrant}:`,
          tex: `\\sin\\alpha = ${sinSign > 0 ? '+' : '-'}\\frac{1}{\\sqrt{1 + (${cotTex})^2}} = ${sinTex}`,
        },
        {
          text: 'Obtenemos el coseno a partir de cotg α = cos α / sen α:',
          tex: `\\cos\\alpha = \\operatorname{cotg}\\alpha \\cdot \\sin\\alpha = (${cotTex})\\cdot(${sinTex}) = ${cosTex}`,
        },
        {
          text: 'Y la tangente es la inversa de la cotangente:',
          tex: `\\tan\\alpha = \\frac{1}{\\operatorname{cotg}\\alpha} = ${tanTex}`,
        },
      ],
    },
  };
}

export function IdentitiesSection() {
  const [proof, setProof] = useState<IdentityProofId>('fundamental');
  const [angle, setAngle] = useState<number>(36);

  // Practice sub-tab: 'checker' (user enters 1 ratio to compute/check others) or 'exercises'
  const [practiceTab, setPracticeTab] = useState<'checker' | 'exercises'>('checker');

  // Interactive Ratio Checker & Solver State
  const [knownRatio, setKnownRatio] = useState<KnownRatio>('sin');
  const [knownInput, setKnownInput] = useState<string>('3/5');
  const [quadrant, setQuadrant] = useState<QuadrantNum>(2);
  const [userChecks, setUserChecks] = useState<Partial<Record<KnownRatio, string>>>({});
  const [solverRevealed, setSolverRevealed] = useState<boolean>(false);
  const [checkedAttempt, setCheckedAttempt] = useState<boolean>(false);

  const rad = angle * DEG_TO_RAD;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanUndefined = Math.abs(cosVal) < 1e-6;
  const cscUndefined = Math.abs(sinVal) < 1e-6;
  const tanVal = tanUndefined ? NaN : sinVal / cosVal;
  const secVal = tanUndefined ? NaN : 1 / cosVal;
  const cotVal = cscUndefined ? NaN : cosVal / sinVal;
  const cscVal = cscUndefined ? NaN : 1 / sinVal;

  // Unit circle coordinates for proof SVG (full circle cleanly inside 380x310 viewBox)
  const CX = 135;
  const CY = 165;
  const R = 98;
  const Y_MIN = 36;
  const X_MAX = 358;
  const px = CX + R * cosVal;
  const py = CY - R * sinVal;

  const tanX = CX + R;
  const rawTanY = tanUndefined ? CY : CY - R * tanVal;
  const tanInBounds = !tanUndefined && rawTanY >= Y_MIN;
  const tanDisplayY = tanInBounds ? rawTanY : Y_MIN;
  const secEndX = tanUndefined
    ? CX
    : tanInBounds
    ? tanX
    : CX + (CY - Y_MIN) / tanVal;
  const secEndY = tanInBounds ? rawTanY : Y_MIN;

  const cotY = CY - R;
  const rawCotX = cscUndefined ? CX : CX + R * cotVal;
  const cotInBounds = !cscUndefined && rawCotX <= X_MAX;
  const cotDisplayX = cotInBounds ? rawCotX : X_MAX;
  const cscEndX = cscUndefined ? CX : cotInBounds ? rawCotX : X_MAX;
  const cscEndY = cscUndefined
    ? CY
    : cotInBounds
    ? cotY
    : CY - (X_MAX - CX) * tanVal;

  const parsedKnown = parseMathInput(knownInput);
  const solved =
    parsedKnown.valid && parsedKnown.value !== undefined
      ? solveFromOneRatio(knownRatio, parsedKnown.value, quadrant)
      : null;

  const knownMeta = RATIO_META.find((r) => r.id === knownRatio) ?? RATIO_META[0];
  const otherRatios = RATIO_META.filter((r) => r.id !== knownRatio);
  const hasAnyUserCheck = otherRatios.some((r) => (userChecks[r.id] ?? '').trim().length > 0);

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="space-y-2">
        <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#93a5ff] font-medium">
          Apartado 02 · Origen geométrico y cálculo entre razones
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-slate-100">
          Relaciones trigonométricas
        </h2>
        <p className="text-stone-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Las identidades fundamentales no se memorizan sin motivo: nacen directamente del teorema de Pitágoras y de la semejanza de triángulos (teorema de Tales) sobre la circunferencia de radio 1.
        </p>
      </div>

      {/* Interactive Proof Laboratory */}
      <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.10] p-5 sm:p-8 shadow-sm transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left SVG + live verification cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
              <svg
                viewBox="0 0 380 310"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Demostración geométrica interactiva de relaciones trigonométricas"
              >
                {/* Axes */}
                <line x1="20" y1={CY} x2="365" y2={CY} className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.4" />
                <line x1={CX} y1="34" x2={CX} y2="294" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="1.4" />

                {/* Unit Circle (completely visible inside 380x310) */}
                <circle
                  cx={CX}
                  cy={CY}
                  r={R}
                  fill="none"
                  className="stroke-stone-300 dark:stroke-slate-700"
                  strokeWidth="1.8"
                />

                {/* Proof 1: Pythagoras fundamental triangle */}
                {proof === 'fundamental' && (
                  <>
                    <polygon
                      points={`${CX},${CY} ${px},${CY} ${px},${py}`}
                      className="fill-[#1c2b8c]/10 dark:fill-[#6b80ff]/15"
                    />
                    {/* Right angle */}
                    {sinVal > 0.14 && cosVal > 0.14 && (
                      <polyline
                        points={`${px - 10},${CY} ${px - 10},${CY - 10} ${px},${CY - 10}`}
                        fill="none"
                        className="stroke-stone-500 dark:stroke-slate-400"
                        strokeWidth="1.4"
                      />
                    )}
                    <line x1={CX} y1={CY} x2={px} y2={CY} className="stroke-[#1c2b8c] dark:stroke-[#6b80ff]" strokeWidth="3.8" strokeLinecap="round" />
                    <line x1={px} y1={CY} x2={px} y2={py} className="stroke-rose-700 dark:stroke-rose-400" strokeWidth="3.8" strokeLinecap="round" />
                    <line x1={CX} y1={CY} x2={px} y2={py} className="stroke-stone-800 dark:stroke-slate-200" strokeWidth="2.5" strokeLinecap="round" />
                    {cosVal > 0.2 && (
                      <text x={(CX + px) / 2} y={CY + 16} textAnchor="middle" className="fill-[#1c2b8c] dark:fill-[#8ea1ff] text-[12px] font-mono-math font-semibold">
                        cos α
                      </text>
                    )}
                    {sinVal > 0.2 && (
                      <text x={px + 8} y={(CY + py) / 2 + 4} className="fill-rose-700 dark:fill-rose-400 text-[12px] font-mono-math font-semibold">
                        sen α
                      </text>
                    )}
                    {sinVal > 0.18 && cosVal > 0.18 && (
                      <text x={(CX + px) / 2 - 12} y={(CY + py) / 2 - 8} className="fill-stone-800 dark:fill-slate-200 text-[12px] font-mono-math font-semibold">
                        r = 1
                      </text>
                    )}
                    <text x="16" y="22" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                      Pitágoras en △OQP: (sen α)² + (cos α)² = 1²
                    </text>
                  </>
                )}

                {/* Proof 2 & 3: Similar Triangles (Tangent & Secant) */}
                {(proof === 'tangent' || proof === 'secant') && (
                  <>
                    {/* Big right triangle OAT (shaded only when intersection fits inside frame) */}
                    {tanInBounds && (
                      <polygon
                        points={`${CX},${CY} ${tanX},${CY} ${tanX},${rawTanY}`}
                        className={
                          proof === 'secant'
                            ? 'fill-emerald-600/12 dark:fill-emerald-400/15'
                            : 'fill-emerald-600/8 dark:fill-emerald-400/10'
                        }
                      />
                    )}
                    {/* Small triangle OQP */}
                    <polygon
                      points={`${CX},${CY} ${px},${CY} ${px},${py}`}
                      className="fill-[#1c2b8c]/14 dark:fill-[#6b80ff]/20"
                    />
                    {/* Tangent guide line */}
                    <line x1={tanX} y1={Y_MIN} x2={tanX} y2="288" className="stroke-emerald-600/35 dark:stroke-emerald-400/35" strokeDasharray="4 4" />
                    {/* Base = 1 */}
                    <line x1={CX} y1={CY} x2={tanX} y2={CY} className="stroke-[#1c2b8c] dark:stroke-[#6b80ff]" strokeWidth="3.2" strokeLinecap="round" />
                    {/* Small sin */}
                    {proof === 'tangent' && (
                      <line x1={px} y1={CY} x2={px} y2={py} className="stroke-rose-700 dark:stroke-rose-400" strokeWidth="3.2" strokeLinecap="round" />
                    )}
                    {/* Tangent vertical leg */}
                    {!tanUndefined && (
                      <>
                        <line
                          x1={tanX}
                          y1={CY}
                          x2={tanX}
                          y2={tanDisplayY}
                          className="stroke-emerald-700 dark:stroke-emerald-400"
                          strokeWidth="3.8"
                          strokeLinecap="round"
                        />
                        {!tanInBounds && (
                          <polygon
                            points={`${tanX},${Y_MIN - 2} ${tanX - 5},${Y_MIN + 8} ${tanX + 5},${Y_MIN + 8}`}
                            className="fill-emerald-700 dark:fill-emerald-400"
                          />
                        )}
                      </>
                    )}
                    {/* Secant hypotenuse (strictly collinear through O and P) */}
                    <line
                      x1={CX}
                      y1={CY}
                      x2={tanUndefined ? px : secEndX}
                      y2={tanUndefined ? py : secEndY}
                      className={
                        proof === 'secant'
                          ? 'stroke-amber-700 dark:stroke-amber-400'
                          : 'stroke-stone-700 dark:stroke-slate-300'
                      }
                      strokeWidth={proof === 'secant' ? '3.4' : '2'}
                      strokeLinecap="round"
                    />
                    {/* Right angle at A */}
                    {!tanUndefined && tanVal > 0.14 && (
                      <polyline
                        points={`${tanX - 10},${CY} ${tanX - 10},${CY - 10} ${tanX},${CY - 10}`}
                        fill="none"
                        className="stroke-emerald-700/70 dark:stroke-emerald-400/70"
                        strokeWidth="1.4"
                      />
                    )}
                    {!tanUndefined && tanVal > 0.08 && (
                      <text x={tanX + 8} y={(CY + tanDisplayY) / 2 + 4} className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-mono-math font-semibold">
                        {tanInBounds ? 'tan α' : 'tan α ↑'}
                      </text>
                    )}
                    <text x={(CX + tanX) / 2} y={CY + 17} textAnchor="middle" className="fill-[#1c2b8c] dark:fill-[#8ea1ff] text-[12px] font-mono-math font-semibold">
                      {proof === 'tangent' ? 'cos α (y base = 1)' : 'cateto = 1'}
                    </text>
                    {proof === 'secant' && !tanUndefined && tanVal > 0.18 && (
                      <text x={(CX + secEndX) / 2 - 12} y={(CY + secEndY) / 2 - 10} textAnchor="end" className="fill-amber-700 dark:fill-amber-400 text-[12px] font-mono-math font-semibold">
                        sec α = 1/cos α
                      </text>
                    )}
                    <text x="16" y="22" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                      {tanUndefined
                        ? 'En 90°: cos 90° = 0 → tan 90° y sec 90° no existen'
                        : proof === 'tangent'
                        ? 'Tales (△OQP ~ △OAT): tan α / 1 = sen α / cos α'
                        : 'Pitágoras en △OAT: 1² + tan²α = sec²α'}
                    </text>
                  </>
                )}

                {/* Proof 4: Cosecant & Cotangent */}
                {proof === 'cosecant' && (
                  <>
                    {cotInBounds && (
                      <polygon
                        points={`${CX},${CY} ${CX},${cotY} ${rawCotX},${cotY}`}
                        className="fill-amber-600/10 dark:fill-amber-400/15"
                      />
                    )}
                    <line x1="25" y1={cotY} x2="365" y2={cotY} className="stroke-amber-600/35 dark:stroke-amber-400/35" strokeDasharray="4 4" />
                    <line x1={CX} y1={CY} x2={CX} y2={cotY} className="stroke-rose-700 dark:stroke-rose-400" strokeWidth="3.5" strokeLinecap="round" />
                    {!cscUndefined && (
                      <>
                        <line x1={CX} y1={cotY} x2={cotDisplayX} y2={cotY} className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="3.8" strokeLinecap="round" />
                        {!cotInBounds && (
                          <polygon
                            points={`${X_MAX + 2},${cotY} ${X_MAX - 8},${cotY - 5} ${X_MAX - 8},${cotY + 5}`}
                            className="fill-emerald-700 dark:fill-emerald-400"
                          />
                        )}
                      </>
                    )}
                    {/* Cosecant hypotenuse (strictly collinear through O and P) */}
                    <line
                      x1={CX}
                      y1={CY}
                      x2={cscUndefined ? px : cscEndX}
                      y2={cscUndefined ? py : cscEndY}
                      className="stroke-amber-700 dark:stroke-amber-400"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {!cscUndefined && cotVal > 0.14 && (
                      <polyline
                        points={`${CX},${cotY + 10} ${CX + 10},${cotY + 10} ${CX + 10},${cotY}`}
                        fill="none"
                        className="stroke-stone-500 dark:stroke-slate-400"
                        strokeWidth="1.4"
                      />
                    )}
                    <text x={CX - 8} y={(CY + cotY) / 2 + 4} textAnchor="end" className="fill-rose-700 dark:fill-rose-400 text-[12px] font-mono-math font-semibold">
                      1
                    </text>
                    {!cscUndefined && cotVal > 0.08 && (
                      <text x={(CX + cotDisplayX) / 2} y={cotY - 8} textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-mono-math font-semibold">
                        {cotInBounds ? 'cot α' : 'cot α →'}
                      </text>
                    )}
                    {!cscUndefined && cotVal > 0.22 && (
                      <text x={(CX + cscEndX) / 2 + 10} y={(CY + cscEndY) / 2 + 16} className="fill-amber-700 dark:fill-amber-400 text-[12px] font-mono-math font-semibold">
                        csc α = 1/sen α
                      </text>
                    )}
                    <text x="16" y="22" className="fill-stone-500 dark:fill-slate-400 text-[11px] font-mono-math">
                      {cscUndefined
                        ? 'En 0°: sen 0° = 0 → cot 0° y csc 0° no existen'
                        : 'Pitágoras en △OBM: 1² + cot²α = csc²α'}
                    </text>
                  </>
                )}

                {/* Point P marker */}
                <circle cx={px} cy={py} r="4.5" className="fill-[#1c2b8c] dark:fill-[#8ea1ff] stroke-white dark:stroke-slate-900" strokeWidth="1.8" />
              </svg>
            </div>

            {/* Live numerical verification cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {proof === 'fundamental' && (
                <>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                      <MathFormula tex="\sin^2\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {formatDecimal(sinVal * sinVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-[#1c2b8c] dark:text-[#8ea1ff] font-semibold">
                      <MathFormula tex="\cos^2\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {formatDecimal(cosVal * cosVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      Suma exacta
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {formatDecimal(sinVal * sinVal + cosVal * cosVal, 4)}
                    </p>
                  </div>
                </>
              )}

              {proof === 'tangent' && (
                <>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                      <MathFormula tex="\sin\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {formatDecimal(sinVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-[#1c2b8c] dark:text-[#8ea1ff] font-semibold">
                      <MathFormula tex="\cos\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {formatDecimal(cosVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      <MathFormula tex="\frac{\sin\alpha}{\cos\alpha} = \tan\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {tanUndefined ? 'No existe' : formatDecimal(tanVal, 4)}
                    </p>
                  </div>
                </>
              )}

              {proof === 'secant' && (
                <>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      <MathFormula tex="1 + \tan^2\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {tanUndefined ? 'No existe' : formatDecimal(1 + tanVal * tanVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                      <MathFormula tex="\frac{1}{\cos^2\alpha} = \sec^2\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {tanUndefined ? 'No existe' : formatDecimal(secVal * secVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-stone-600 dark:text-slate-400 font-semibold">
                      Diferencia
                    </p>
                    <p className="font-mono-math text-base font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                      {tanUndefined ? 'Indefinida' : '0,0000'}
                    </p>
                  </div>
                </>
              )}

              {proof === 'cosecant' && (
                <>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      <MathFormula tex="1 + \cot^2\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {cscUndefined ? 'No existe' : formatDecimal(1 + cotVal * cotVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                      <MathFormula tex="\frac{1}{\sin^2\alpha} = \csc^2\alpha" />
                    </p>
                    <p className="font-mono-math text-base font-semibold text-stone-900 dark:text-slate-100 mt-1">
                      {cscUndefined ? 'No existe' : formatDecimal(cscVal * cscVal, 4)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 shadow-sm">
                    <p className="text-xs text-stone-600 dark:text-slate-400 font-semibold">
                      Diferencia
                    </p>
                    <p className="font-mono-math text-base font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                      {cscUndefined ? 'Indefinida' : '0,0000'}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Controls Panel */}
          <div className="lg:col-span-5 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-[#1c2b8c]/15 dark:border-[#6b80ff]/20 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
                ¿De dónde sale cada fórmula?
              </h3>
              <button
                type="button"
                onClick={() => {
                  setProof('fundamental');
                  setAngle(36);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a5ff] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            <div className="space-y-2">
              {(
                [
                  { id: 'fundamental', label: 'Relación fundamental', tex: '\\sin^2\\alpha + \\cos^2\\alpha = 1' },
                  { id: 'tangent', label: 'Cociente de la tangente', tex: '\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}' },
                  { id: 'secant', label: 'Relación con la secante', tex: '1 + \\tan^2\\alpha = \\sec^2\\alpha' },
                  { id: 'cosecant', label: 'Relación con la cosecante', tex: '1 + \\operatorname{cotg}^2\\alpha = \\operatorname{cosec}^2\\alpha' },
                ] as { id: IdentityProofId; label: string; tex: string }[]
              ).map((item) => {
                const active = proof === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProof(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-[#1c2b8c] dark:bg-[#2a3eb1] text-white border-[#1c2b8c] dark:border-[#4b62e0]'
                        : 'bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/40'
                    }`}
                  >
                    <span className="text-xs font-semibold">{item.label}</span>
                    <span className={active ? 'text-indigo-100' : 'text-stone-700 dark:text-slate-300'}>
                      <MathFormula tex={item.tex} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="id-angle-slider" className="font-medium text-stone-700 dark:text-slate-300">
                  Comprobar para α
                </label>
                <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">
                  {angle}°
                </span>
              </div>
              <input
                id="id-angle-slider"
                type="range"
                min={0}
                max={90}
                step={1}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full trig-slider cursor-pointer"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 text-xs text-stone-700 dark:text-slate-300 leading-relaxed space-y-1.5">
              {proof === 'fundamental' && (
                <>
                  <p className="font-semibold text-stone-900 dark:text-slate-100">Origen (Teorema de Pitágoras):</p>
                  <p>
                    En el triángulo rectángulo formado dentro de la circunferencia de radio 1, los catetos miden <MathFormula tex="\cos\alpha" /> y <MathFormula tex="\sin\alpha" />, y la hipotenusa es <MathFormula tex="1" />.
                  </p>
                </>
              )}
              {proof === 'tangent' && (
                <>
                  <p className="font-semibold text-stone-900 dark:text-slate-100">Origen (Teorema de Tales):</p>
                  <p>
                    Los triángulos rectángulos <MathFormula tex="\triangle OQP" /> y <MathFormula tex="\triangle OAT" /> son semejantes, por lo que sus catetos son proporcionales: <MathFormula tex="\frac{\tan\alpha}{1} = \frac{\sin\alpha}{\cos\alpha}" />.
                  </p>
                </>
              )}
              {proof === 'secant' && (
                <>
                  <p className="font-semibold text-stone-900 dark:text-slate-100">Origen algebraico y geométrico:</p>
                  <p>
                    Divide toda la relación fundamental entre <MathFormula tex="\cos^2\alpha" />: <MathFormula tex="\frac{\sin^2\alpha}{\cos^2\alpha} + \frac{\cos^2\alpha}{\cos^2\alpha} = \frac{1}{\cos^2\alpha} \implies \tan^2\alpha + 1 = \sec^2\alpha" />.
                  </p>
                </>
              )}
              {proof === 'cosecant' && (
                <>
                  <p className="font-semibold text-stone-900 dark:text-slate-100">Origen algebraico y geométrico:</p>
                  <p>
                    Divide toda la relación fundamental entre <MathFormula tex="\sin^2\alpha" />: <MathFormula tex="\frac{\sin^2\alpha}{\sin^2\alpha} + \frac{\cos^2\alpha}{\sin^2\alpha} = \frac{1}{\sin^2\alpha} \implies 1 + \cot^2\alpha = \csc^2\alpha" />.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Brief Step-by-Step Worked Example */}
      <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
          Ejemplo paso a paso: hallar todas las razones a partir de una
        </h3>
        <p className="text-sm text-stone-700 dark:text-slate-300">
          Sabiendo que <MathFormula tex="\tan\alpha = -\frac{3}{4}" /> y que <MathFormula tex="\alpha" /> está en el <strong>IV cuadrante</strong>, calcula <MathFormula tex="\cos\alpha" /> y <MathFormula tex="\sin\alpha" />.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 space-y-2">
            <p className="text-xs font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">1. Usar 1 + tan²α = 1/cos²α</p>
            <MathFormula tex="1 + \left(-\frac{3}{4}\right)^2 = \frac{25}{16} = \frac{1}{\cos^2\alpha}" display />
          </div>
          <div className="p-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 space-y-2">
            <p className="text-xs font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">2. Elegir signo del IV cuadrante</p>
            <MathFormula tex="\cos\alpha = +\sqrt{\frac{16}{25}} = \frac{4}{5}" display />
          </div>
          <div className="p-4 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200/80 dark:border-slate-800 space-y-2">
            <p className="text-xs font-semibold text-[#1c2b8c] dark:text-[#93a5ff]">3. Despejar el seno</p>
            <MathFormula tex="\sin\alpha = \tan\alpha \cdot \cos\alpha = -\frac{3}{5}" display />
          </div>
        </div>
      </div>

      {/* Interactive Practice Zone Switcher: Ratio Checker vs Graduated Exercises */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-xl bg-stone-200/70 dark:bg-slate-800 border border-stone-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setPracticeTab('checker')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                practiceTab === 'checker'
                  ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Comprobador de razones</span>
            </button>
            <button
              type="button"
              onClick={() => setPracticeTab('exercises')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                practiceTab === 'exercises'
                  ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Ejercicios guiados</span>
            </button>
          </div>
        </div>

        {practiceTab === 'checker' ? (
          <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 dark:text-slate-100">
                Introduce una razón para calcular y comprobar las demás
              </h3>
              <p className="text-sm text-stone-600 dark:text-slate-400 mt-1">
                Indica el dato conocido y el cuadrante. Puedes introducir tus propios cálculos para verificar si son correctos o pulsar «Calcular todas las razones» para ver la resolución paso a paso.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left input configuration */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                      1. Razón conocida
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800">
                      {RATIO_META.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setKnownRatio(r.id);
                            setCheckedAttempt(false);
                            setUserChecks({});
                          }}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            knownRatio === r.id
                              ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white shadow-sm'
                              : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                      2. Cuadrante de α
                    </span>
                    <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800">
                      {([1, 2, 3, 4] as QuadrantNum[]).map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => {
                            setQuadrant(q);
                            setCheckedAttempt(false);
                          }}
                          className={`py-2 rounded-lg text-xs font-mono-math font-semibold transition-colors cursor-pointer ${
                            quadrant === q
                              ? 'bg-[#1c2b8c] dark:bg-[#354bc4] text-white'
                              : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
                          }`}
                        >
                          {q === 1 ? 'I' : q === 2 ? 'II' : q === 3 ? 'III' : 'IV'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <MathInput
                  id="known-ratio-value"
                  label={`3. Valor de ${knownMeta.label}:`}
                  value={knownInput}
                  onChange={(v) => {
                    setKnownInput(v);
                    setCheckedAttempt(false);
                  }}
                  placeholder={`Ej: ${knownMeta.example}, -√3/2, 2`}
                />

                {solved?.error && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-900 dark:text-amber-200">
                    {solved.error}
                  </div>
                )}

                {/* Optional self-check inputs for all remaining 5 ratios */}
                <div className="pt-3 border-t border-stone-200/80 dark:border-slate-800 space-y-3">
                  <p className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                    4. (Opcional) Escribe tus resultados para comprobar si están bien:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {otherRatios.map((r) => {
                      const rawVal = userChecks[r.id] ?? '';
                      const expectedVal = solved?.result ? solved.result[r.id] : undefined;
                      const checkRes =
                        checkedAttempt && solved?.result && rawVal.trim() && expectedVal !== undefined
                          ? checkMathAnswer(
                              rawVal,
                              Number.isFinite(expectedVal) ? expectedVal : 'undefined'
                            )
                          : null;

                      return (
                        <div key={r.id} className="space-y-1">
                          <label
                            htmlFor={`check-${r.id}`}
                            className="text-xs font-medium text-stone-700 dark:text-slate-300"
                          >
                            {r.label}
                          </label>
                          <input
                            id={`check-${r.id}`}
                            type="text"
                            value={rawVal}
                            onChange={(e) => {
                              setUserChecks((prev) => ({ ...prev, [r.id]: e.target.value }));
                              setCheckedAttempt(false);
                            }}
                            placeholder={`Ej: ${r.example}`}
                            className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-math text-stone-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1c2b8c]/40"
                          />
                          {checkRes && (
                            <p
                              className={`inline-flex items-center gap-1 text-xs font-medium mt-0.5 ${
                                checkRes.isCorrect
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-rose-700 dark:text-rose-400'
                              }`}
                            >
                              {checkRes.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Correcto
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5 shrink-0" /> Revisa
                                </>
                              )}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={!solved?.result}
                    onClick={() => {
                      setCheckedAttempt(true);
                      setSolverRevealed(true);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#1c2b8c] hover:bg-[#141f6b] dark:bg-[#354bc4] dark:hover:bg-[#2a3eb1] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {hasAnyUserCheck
                      ? 'Comprobar y ver todas las razones'
                      : 'Calcular todas las razones'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setKnownRatio('sin');
                      setKnownInput('3/5');
                      setQuadrant(2);
                      setUserChecks({});
                      setCheckedAttempt(false);
                      setSolverRevealed(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-300 text-sm font-medium hover:bg-stone-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Limpiar</span>
                  </button>
                </div>
              </div>

              {/* Right computed results panel */}
              <div className="lg:col-span-6 rounded-xl bg-[#faf7f2] dark:bg-[#0e1117] border border-stone-200 dark:border-slate-800 p-5 space-y-4">
                <h4 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
                  Resultados exactos y decimales
                </h4>

                {!solverRevealed || !solved?.result ? (
                  <p className="text-sm text-stone-500 dark:text-slate-400 leading-relaxed py-8 text-center">
                    Introduce una razón válida y pulsa el botón para obtener las seis razones trigonométricas junto con su procedimiento paso a paso.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {RATIO_META.map((item) => {
                        const val = solved.result![item.id];
                        return (
                          <div
                            key={item.id}
                            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800"
                          >
                            <div className="text-xs text-stone-500 dark:text-slate-400">
                              <MathFormula tex={item.tex} />
                            </div>
                            <div className="text-sm font-semibold text-stone-900 dark:text-slate-100 mt-1">
                              <MathFormula tex={formatBestExactOrDecimalTex(val)} />
                            </div>
                            <div className="font-mono-math text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                              {Number.isFinite(val) ? `≈ ${formatDecimal(val, 4)}` : 'Indefinida'}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-3 border-t border-stone-200/80 dark:border-slate-800 space-y-2.5">
                      <p className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                        Desarrollo paso a paso
                      </p>
                      <ol className="space-y-2 text-xs sm:text-sm text-stone-800 dark:text-slate-200">
                        {solved.result.steps.map((st, idx) => (
                          <li key={idx} className="space-y-1">
                            <p>
                              <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#93a5ff] mr-1.5">
                                {idx + 1}.
                              </span>
                              {st.text}
                            </p>
                            <div className="pl-5">
                              <MathFormula tex={st.tex} />
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <ExerciseCard
            title="Practica: Relaciones trigonométricas"
            subtitle="Calcula la razón pedida aplicando las identidades fundamentales y cuidando el signo del cuadrante."
            exercises={IDENTITIES_EXERCISES}
          />
        )}
      </div>
    </div>
  );
}
