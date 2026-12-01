// Campos SINTÉTICOS de demostración (no son datos del concurso): solo ilustran el flujo GFS → base D5 → corrector.
// Rejilla reducida 36×18 (la real es 70×35), fila 0 = norte. Región aproximada: costa de Áncash (lat −8.4…−10.3, lon −78…−77.3).
export const ROWS = 36;
export const COLS = 18;

function rng(seed) {
  let x = seed >>> 0;
  return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
}

function smoothNoise(seed, scale = 3) {
  const r = rng(seed);
  const gr = Math.ceil(ROWS / scale) + 2, gc = Math.ceil(COLS / scale) + 2;
  const g = Array.from({ length: gr }, () => Array.from({ length: gc }, () => r() * 2 - 1));
  const out = [];
  for (let i = 0; i < ROWS; i++) {
    for (let j = 0; j < COLS; j++) {
      const y = i / scale, x = j / scale, y0 = Math.floor(y), x0 = Math.floor(x), fy = y - y0, fx = x - x0;
      out.push(g[y0][x0] * (1 - fy) * (1 - fx) + g[y0][x0 + 1] * (1 - fy) * fx + g[y0 + 1][x0] * fy * (1 - fx) + g[y0 + 1][x0 + 1] * fy * fx);
    }
  }
  return out;
}

// Elevación sintética: llanura costera al oeste y cordillera al este (en metros).
export const ELEV = (() => {
  const n = smoothNoise(7, 4);
  return n.map((v, k) => {
    const j = k % COLS;
    return Math.max(0, 4200 * Math.pow(j / (COLS - 1), 1.6) + 450 * v);
  });
})();

// Hora del día y régimen modulan los campos para que la demo responda a los controles.
export function makeFields(hour = 12, regime = 1) {
  const d = Math.sin(((hour - 9) / 24) * 2 * Math.PI);
  const n1 = smoothNoise(11 + regime, 5), n2 = smoothNoise(23 + regime, 3), n3 = smoothNoise(37, 2);
  const truth = [[], [], [], []], gfs = [[], [], [], []];
  for (let k = 0; k < ROWS * COLS; k++) {
    const z = ELEV[k] / 1000;
    const T = 297 - 6.5 * z + 3 * d + 0.8 * n1[k];
    const RH = Math.min(100, Math.max(5, 78 - 9 * z - 12 * d + 8 * n2[k]));
    const U = (regime >= 2 ? 3.2 : 1.2) * (regime % 2 ? 1 : -1) + 1.5 * n2[k] - 0.4 * z;
    const V = 1.8 + 1.2 * n1[k] + 0.6 * Math.cos(d);
    const vals = [RH, T, U, V];
    vals.forEach((v, c) => truth[c].push(v));
  }
  // GFS grueso: promedio por bloques de 3×3 (pierde el detalle orográfico)
  for (let c = 0; c < 4; c++) {
    for (let i = 0; i < ROWS; i++) {
      for (let j = 0; j < COLS; j++) {
        const bi = Math.floor(i / 3) * 3, bj = Math.floor(j / 3) * 3;
        let s = 0, m = 0;
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { if (bi + a < ROWS && bj + b < COLS) { s += truth[c][(bi + a) * COLS + bj + b]; m++; } }
        gfs[c].push(s / m);
      }
    }
  }
  // Base D5: GFS + gran parte del detalle + error sistemático; residuo predicho: parte del error restante + ruido
  const bias = [4, -0.6, 0.5, -0.3];
  const base = [[], [], [], []], resid = [[], [], [], []];
  for (let c = 0; c < 4; c++) {
    for (let k = 0; k < ROWS * COLS; k++) {
      const b = gfs[c][k] + 0.8 * (truth[c][k] - gfs[c][k]) + bias[c] * (0.5 + 0.5 * n3[k]);
      base[c].push(c === 0 ? Math.min(100, Math.max(0, b)) : b);
      resid[c].push(0.55 * (truth[c][k] - base[c][k]) + 0.35 * bias[c] * n2[k]);   // corrección física aprendida (demo)
    }
  }
  return { truth, gfs, base, resid };
}

export function applyAlpha(base, resid, alphas) {
  return base.map((ch, c) => ch.map((v, k) => {
    const p = v + alphas[c] * resid[c][k];
    return c === 0 ? Math.min(100, Math.max(0, p)) : p;
  }));
}

export function rmse(a, b) {
  let s = 0;
  for (let k = 0; k < a.length; k++) s += (a[k] - b[k]) ** 2;
  return Math.sqrt(s / a.length);
}
