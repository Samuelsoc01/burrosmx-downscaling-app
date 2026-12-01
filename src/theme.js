export const C = {
  bg: '#F4F6F8', card: '#FFFFFF', ink: '#14202B', sub: '#5B6B7A', line: '#E2E7EC',
  primary: '#1F6FEB', good: '#1A7F37', bad: '#CF222E', warn: '#9A6700',
};

export const VARS = ['RH', 'T', 'U', 'V'];
export const UNITS = ['%', 'K', 'm/s', 'm/s'];
export const REF = [25.36, 2.0652, 2.6776, 2.0876];

// Escala divergente azul → blanco → rojo para t ∈ [-1, 1].
export function diverging(t) {
  const x = Math.max(-1, Math.min(1, t));
  const a = Math.abs(x);
  const [r, g, b] = x < 0 ? [33, 102, 172] : [178, 24, 43];
  const mix = (c) => Math.round(255 + (c - 255) * a);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

// Escala secuencial (viridis simplificada) para t ∈ [0, 1].
const STOPS = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
export function sequential(t) {
  const x = Math.max(0, Math.min(1, t)) * (STOPS.length - 1);
  const i = Math.min(STOPS.length - 2, Math.floor(x));
  const f = x - i;
  const c = STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * f));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export const fmt = (v, d = 4) => (v === null || v === undefined || Number.isNaN(v) ? '—' : Number(v).toFixed(d));
export const fmtDelta = (v, d = 5) => (v === null || v === undefined ? '—' : `${v > 0 ? '+' : ''}${Number(v).toFixed(d)}`);
