/**
 * Mathematical utilities for trigonometry formatting, exact radical simplification,
 * and robust parsing of user answers (fractions, radicals, decimals, "no existe").
 */

export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** Normalize angle to [0, 360) */
export function normalizeAngle(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/** Return quadrant label in Spanish */
export function getQuadrantInfo(deg: number): {
  quadrant: 1 | 2 | 3 | 4 | 0;
  label: string;
  short: string;
} {
  const a = normalizeAngle(deg);
  if (Math.abs(a) < 1e-6 || Math.abs(a - 360) < 1e-6) {
    return { quadrant: 0, label: 'Eje X positivo (0°)', short: 'Eje X⁺' };
  }
  if (Math.abs(a - 90) < 1e-6) {
    return { quadrant: 0, label: 'Eje Y positivo (90°)', short: 'Eje Y⁺' };
  }
  if (Math.abs(a - 180) < 1e-6) {
    return { quadrant: 0, label: 'Eje X negativo (180°)', short: 'Eje X⁻' };
  }
  if (Math.abs(a - 270) < 1e-6) {
    return { quadrant: 0, label: 'Eje Y negativo (270°)', short: 'Eje Y⁻' };
  }
  if (a > 0 && a < 90) return { quadrant: 1, label: 'Cuadrante I', short: 'I C' };
  if (a > 90 && a < 180) return { quadrant: 2, label: 'Cuadrante II', short: 'II C' };
  if (a > 180 && a < 270) return { quadrant: 3, label: 'Cuadrante III', short: 'III C' };
  return { quadrant: 4, label: 'Cuadrante IV', short: 'IV C' };
}

/** Exact trigonometric values in LaTeX for common angles (multiples of 15° / 30° / 45°) */
const EXACT_SIN: Record<number, string> = {
  0: '0',
  30: '\\frac{1}{2}',
  45: '\\frac{\\sqrt{2}}{2}',
  60: '\\frac{\\sqrt{3}}{2}',
  90: '1',
  120: '\\frac{\\sqrt{3}}{2}',
  135: '\\frac{\\sqrt{2}}{2}',
  150: '\\frac{1}{2}',
  180: '0',
  210: '-\\frac{1}{2}',
  225: '-\\frac{\\sqrt{2}}{2}',
  240: '-\\frac{\\sqrt{3}}{2}',
  270: '-1',
  300: '-\\frac{\\sqrt{3}}{2}',
  315: '-\\frac{\\sqrt{2}}{2}',
  330: '-\\frac{1}{2}',
};

const EXACT_COS: Record<number, string> = {
  0: '1',
  30: '\\frac{\\sqrt{3}}{2}',
  45: '\\frac{\\sqrt{2}}{2}',
  60: '\\frac{1}{2}',
  90: '0',
  120: '-\\frac{1}{2}',
  135: '-\\frac{\\sqrt{2}}{2}',
  150: '-\\frac{\\sqrt{3}}{2}',
  180: '-1',
  210: '-\\frac{\\sqrt{3}}{2}',
  225: '-\\frac{\\sqrt{2}}{2}',
  240: '-\\frac{1}{2}',
  270: '0',
  300: '\\frac{1}{2}',
  315: '\\frac{\\sqrt{2}}{2}',
  330: '\\frac{\\sqrt{3}}{2}',
};

const EXACT_TAN: Record<number, string> = {
  0: '0',
  30: '\\frac{\\sqrt{3}}{3}',
  45: '1',
  60: '\\sqrt{3}',
  90: '\\nexists',
  120: '-\\sqrt{3}',
  135: '-1',
  150: '-\\frac{\\sqrt{3}}{3}',
  180: '0',
  210: '\\frac{\\sqrt{3}}{3}',
  225: '1',
  240: '\\sqrt{3}',
  270: '\\nexists',
  300: '-\\sqrt{3}',
  315: '-1',
  330: '-\\frac{\\sqrt{3}}{3}',
};

export function getExactTrigTex(
  fn: 'sin' | 'cos' | 'tan',
  deg: number
): string | null {
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) > 1e-6) return null;
  const norm = normalizeAngle(rounded);
  if (fn === 'sin') return EXACT_SIN[norm] ?? null;
  if (fn === 'cos') return EXACT_COS[norm] ?? null;
  return EXACT_TAN[norm] ?? null;
}

export function formatAngleRadiansTex(deg: number): string {
  const rounded = Math.round(deg);
  if (Math.abs(deg - rounded) > 1e-6) {
    return `${(deg * DEG_TO_RAD).toFixed(3)}\\text{ rad}`;
  }
  if (rounded === 0) return '0\\text{ rad}';
  const sign = rounded < 0 ? '-' : '';
  const absDeg = Math.abs(rounded);
  const g = gcd(absDeg, 180);
  const num = absDeg / g;
  const den = 180 / g;
  if (den === 1) {
    return num === 1 ? `${sign}\\pi` : `${sign}${num}\\pi`;
  }
  const numStr = num === 1 ? '\\pi' : `${num}\\pi`;
  return `${sign}\\frac{${numStr}}{${den}}`;
}

export function formatDecimal(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return 'No existe';
  if (Math.abs(val) < 1e-9) return (0).toFixed(digits).replace('.', ',');
  return val.toFixed(digits).replace('.', ',');
}

/** Simplify sqrt(n) into a * sqrt(b) */
export function simplifySquareRoot(n: number): { outside: number; inside: number } {
  const rounded = Math.round(n);
  if (rounded <= 0) return { outside: 0, inside: 1 };
  let outside = 1;
  let inside = rounded;
  for (let d = 2; d * d <= inside; d++) {
    while (inside % (d * d) === 0) {
      outside *= d;
      inside /= d * d;
    }
  }
  return { outside, inside };
}

/** Format a rationalized radical fraction (sign * num * sqrt(rad) / den) to LaTeX */
export function formatRadicalFractionTex(
  num: number,
  rad: number,
  den: number
): string {
  if (num === 0 || rad === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const absNum = Math.abs(Math.round(num));
  const absDen = Math.abs(Math.round(den));

  const { outside, inside } = simplifySquareRoot(rad);
  const totalNum = absNum * outside;
  const g = gcd(totalNum, absDen);
  const sNum = totalNum / g;
  const sDen = absDen / g;

  const radPart = inside === 1 ? '' : `\\sqrt{${inside}}`;
  const numPart =
    inside === 1 ? `${sNum}` : sNum === 1 ? radPart : `${sNum}${radPart}`;

  if (sDen === 1) {
    return `${sign}${numPart}`;
  }
  return `${sign}\\frac{${numPart}}{${sDen}}`;
}

/** Format a simple fraction a/b as LaTeX */
export function formatFractionTex(num: number, den: number): string {
  return formatRadicalFractionTex(num, 1, den);
}

/**
 * Safely parse a student math expression like:
 * "sqrt(3)/2", "√3/2", "-1/2", "2√3/3", "1/√2", "0,5", "-0.866", "no existe", "∞"
 */
export interface ParsedMathResult {
  valid: boolean;
  isUndefined?: boolean;
  value?: number;
  previewTex?: string;
}

export function parseMathInput(raw: string): ParsedMathResult {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false };

  const lower = trimmed
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (
    lower === 'no existe' ||
    lower === 'no definida' ||
    lower === 'indefinida' ||
    lower === 'indefinido' ||
    lower === 'infinito' ||
    lower === 'inf' ||
    lower === '∞' ||
    lower === 'n/a'
  ) {
    return { valid: true, isUndefined: true, previewTex: '\\nexists' };
  }

  // Convert comma decimals to dot and clean spaces
  let expr = trimmed
    .replace(/,/g, '.')
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/·/g, '*')
    .replace(/÷/g, '/');

  // Normalize √ notation: √(3) -> sqrt(3), √3 -> sqrt(3), 2√3 -> 2*sqrt(3)
  expr = expr.replace(/√\(/g, 'sqrt(');
  expr = expr.replace(/√(\d+(\.\d+)?)/g, 'sqrt($1)');
  expr = expr.replace(/raiz\(/gi, 'sqrt(');
  expr = expr.replace(/pi/gi, 'PI');
  expr = expr.replace(/π/g, 'PI');

  // Insert implicit multiplication: 2sqrt -> 2*sqrt, )sqrt -> )*sqrt, 2( -> 2*(, )( -> )*(, 2PI -> 2*PI
  expr = expr.replace(/(\d|\)|PI)(sqrt\(|PI|\()/g, '$1*$2');
  expr = expr.replace(/(\))(\d)/g, '$1*$2');

  // Validate allowed characters strictly (recursive descent parser, no eval!)
  const allowedPattern = /^[0-9.+\-*/^()a-zA-Z]+$/;
  if (!allowedPattern.test(expr)) {
    return { valid: false };
  }

  try {
    const val = evaluateArithmetic(expr);
    if (!Number.isFinite(val)) return { valid: false };
    return {
      valid: true,
      value: val,
      previewTex: convertInputToPreviewTex(trimmed),
    };
  } catch {
    return { valid: false };
  }
}

/** Convert user's typed string into nice KaTeX preview */
export function convertInputToPreviewTex(raw: string): string {
  const s = raw.trim().replace(/,/g, '.');
  if (!s) return '';

  const lower = s.toLowerCase();
  if (
    lower === 'no existe' ||
    lower === 'indefinida' ||
    lower === '∞'
  ) {
    return '\\nexists';
  }

  // Handle simple top/bottom fraction if there's a single top-level '/'
  let depth = 0;
  let slashIdx = -1;
  let slashCount = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') depth++;
    else if (s[i] === ')') depth--;
    else if (s[i] === '/' && depth === 0) {
      slashIdx = i;
      slashCount++;
    }
  }

  const formatAtom = (part: string): string => {
    let p = part.trim();
    if (p.startsWith('(') && p.endsWith(')')) {
      p = p.slice(1, -1);
    }
    p = p.replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}');
    p = p.replace(/√\(([^)]+)\)/g, '\\sqrt{$1}');
    p = p.replace(/√(\d+(\.\d+)?)/g, '\\sqrt{$1}');
    p = p.replace(/\*/g, '\\cdot ');
    p = p.replace(/pi|π/gi, '\\pi');
    return p;
  };

  if (slashCount === 1 && slashIdx > 0 && slashIdx < s.length - 1) {
    let left = s.slice(0, slashIdx).trim();
    const right = s.slice(slashIdx + 1).trim();
    let sign = '';
    if (left.startsWith('-')) {
      sign = '-';
      left = left.slice(1).trim();
    }
    return `${sign}\\frac{${formatAtom(left)}}{${formatAtom(right)}}`;
  }

  return formatAtom(s);
}

/** Safe recursive-descent arithmetic evaluator supporting +, -, *, /, ^, sqrt(), PI */
function evaluateArithmetic(input: string): number {
  let pos = 0;

  function peek(): string {
    return input[pos] ?? '';
  }

  function parseExpression(): number {
    let left = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = input[pos++];
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = input[pos++];
      const right = parsePower();
      if (op === '/') {
        if (Math.abs(right) < 1e-12) throw new Error('Division by zero');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parsePower(): number {
    let base = parseUnary();
    if (peek() === '^') {
      pos++;
      const exp = parsePower();
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (peek() === '+') {
      pos++;
      return parseUnary();
    }
    if (peek() === '-') {
      pos++;
      return -parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    if (peek() === '(') {
      pos++;
      const val = parseExpression();
      if (peek() !== ')') throw new Error('Unmatched parenthesis');
      pos++;
      return val;
    }

    if (input.slice(pos, pos + 5) === 'sqrt(') {
      pos += 5;
      const val = parseExpression();
      if (peek() !== ')') throw new Error('Unmatched sqrt parenthesis');
      pos++;
      if (val < 0) throw new Error('Negative sqrt');
      return Math.sqrt(val);
    }

    if (input.slice(pos, pos + 2) === 'PI') {
      pos += 2;
      return Math.PI;
    }

    const start = pos;
    let hasDot = false;
    while (pos < input.length && (/[0-9]/.test(input[pos]) || input[pos] === '.')) {
      if (input[pos] === '.') {
        if (hasDot) throw new Error('Multiple decimals');
        hasDot = true;
      }
      pos++;
    }
    if (start === pos) throw new Error(`Unexpected token at ${pos}`);
    return parseFloat(input.slice(start, pos));
  }

  const result = parseExpression();
  if (pos !== input.length) throw new Error('Trailing characters');
  return result;
}

/** Check if user input matches an expected numerical value (or undefined) */
export function checkMathAnswer(
  rawInput: string,
  expected: number | 'undefined',
  tolerance = 0.015
): { isCorrect: boolean; parsed: ParsedMathResult } {
  const parsed = parseMathInput(rawInput);
  if (!parsed.valid) {
    return { isCorrect: false, parsed };
  }
  if (expected === 'undefined') {
    return { isCorrect: Boolean(parsed.isUndefined), parsed };
  }
  if (parsed.isUndefined || parsed.value === undefined) {
    return { isCorrect: false, parsed };
  }
  const diff = Math.abs(parsed.value - expected);
  const relTol = Math.max(tolerance, Math.abs(expected) * 0.008);
  return { isCorrect: diff <= relTol, parsed };
}

/** Try to represent a decimal close to a simple fraction p/q as LaTeX */
export function tryApproximateRational(
  value: number,
  maxDen = 25
): { num: number; den: number } | null {
  for (let den = 1; den <= maxDen; den++) {
    const num = Math.round(value * den);
    if (Math.abs(value - num / den) < 1e-6) {
      const g = gcd(num, den);
      return { num: num / g, den: den / g };
    }
  }
  return null;
}

/** Try to represent a value as a clean radical fraction k*sqrt(r)/d for common r in {1,2,3,5,6,7} */
export function formatBestExactOrDecimalTex(value: number): string {
  if (!Number.isFinite(value)) return '\\nexists';
  if (Math.abs(value) < 1e-9) return '0';

  const rat = tryApproximateRational(value, 25);
  if (rat) {
    return formatFractionTex(rat.num, rat.den);
  }

  const sign = value < 0 ? -1 : 1;
  const absVal = Math.abs(value);
  const rads = [2, 3, 5, 6, 7, 10, 11, 13, 15];
  for (const r of rads) {
    const ratio = absVal / Math.sqrt(r);
    const approx = tryApproximateRational(ratio, 15);
    if (approx) {
      return formatRadicalFractionTex(sign * approx.num, r, approx.den);
    }
  }

  return formatDecimal(value, 4);
}
