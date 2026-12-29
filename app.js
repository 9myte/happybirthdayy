(function () {
  "use strict";

  // Exact constants from glowing_lilies.py (SEED = 11)
  const WIDTH = 1080;
  const HEIGHT = 1920;
  const BACKGROUND = [4, 2, 3];
  const SEED = 11;
  const VIEW_WIDTH = 1.0;

  const LILIES = [
    [0.53, 0.59, 0.00, [0.03, 0.62, 0.78], 0.52, 8.0, -0.373, 0.9943, 1.0465, 0, [0.03, 0.74, 0.67]],
    [0.29, 1.13, 0.06, [-0.50, 0.42, 0.75], 0.49, 22.0, -1.732, 0.9218, 0.9738, 1, [-0.40, 0.55, 0.73]],
  ];

  const PETAL_WIDTH = 0.31;
  const SEPAL_WIDTH = 0.23;
  const PETAL_STEPS = [132, 40];
  const PETAL_PROFILE = [
    [24.0, 42.87, 61.74, 80.69, 101.64, 126.47],
    [27.85, 48.65, 67.52, 88.39, 111.26, 136.1],
  ];
  const PETAL_SPREAD = 0.983;
  const STAMEN_SCALE = 0.9756;
  const PETAL_CUP = 0.17;
  const PETAL_RUFFLE = 0.05;
  const FILAMENT_REACH = 0.70;
  const FILAMENT_SPREAD = 0.24;
  const PISTIL_REACH = 0.84;
  const ANTHER_LENGTH = 0.13;
  const ANTHER_RADIUS = 0.016;
  const ANTHER_BLEND = 0.9;
  const ANTHER_LIFT = 0.6;

  const BUD_BASE = [0.69, 1.31, 0.03];
  const BUD_AXIS = [0.36, 0.90, 0.25];
  const BUD_LENGTH = 0.56;
  const BUD_RADIUS = 0.098;
  const BUD_TWIST = 50.0;
  const BUD_NOD = -1.903;
  const BUD_GLOW = 0.9239;

  const STEMS = [
    [[[0.54, 0.66], [0.56, 0.98], [0.60, 1.38], [0.61, 1.84]], 0.010],
    [[[0.33, 1.17], [0.44, 1.36], [0.56, 1.58], [0.59, 1.84]], 0.009],
    [[[0.69, 1.31], [0.68, 1.47], [0.65, 1.64], [0.62, 1.84]], 0.008],
  ];
  const STEM_DEPTH = -0.04;

  const LEAVES = [
    [[[0.55, 0.84], [0.68, 0.76], [0.82, 0.71], [0.95, 0.62]], 0.034, 60.0, -0.02],
    [[[0.58, 1.34], [0.72, 1.24], [0.85, 1.16], [0.97, 1.03]], 0.030, -50.0, 0.02],
    [[[0.56, 1.50], [0.43, 1.43], [0.30, 1.37], [0.17, 1.24]], 0.030, 40.0, 0.03],
    [[[0.60, 1.64], [0.68, 1.50], [0.78, 1.42], [0.90, 1.36]], 0.024, -30.0, 0.04],
  ];
  const LEAF_FOLD = 0.25;

  const FIBERS = 120;
  const FIBER_ROOT = [0.60, 1.84];
  const FIBER_TARGETS = [
    [0.53, 0.64], [0.33, 1.17], [0.69, 1.31], [0.93, 0.63], [0.96, 1.04], [0.12, 1.30],
    [0.10, 0.92], [0.88, 0.90], [0.42, 0.82], [0.82, 1.38], [0.58, 0.75], [0.45, 1.05],
    [0.25, 1.42], [0.75, 1.02],
  ];
  const FIBER_WIDTH = 0.0045;

  const SWAY = 4.949;
  const ROLL = 0.6046;
  const CAUSTIC = 1.3;
  const CAUSTIC_SHARPNESS = 10;
  const CAUSTIC_ANGLE = 1.7136;
  const DETAIL_CELL = 3.5e-5;

  const SMOKE_LIGHT = 430.0;
  const SMOKE_LINES = [4, 12];
  const SMOKE_SHARPNESS = 10;
  const SMOKE_ANGLE = 1.7136;
  const SMOKE_VEIL = 0.45;
  const SMOKE_EDGE = 0.9;
  const SMOKE_WISP = 0.8;
  const SMOKE_HAZE = 0.03;
  const SMOKE_COVER = [0.18, 0.58];
  const SMOKE_REACH = 0.13;
  const SMOKE_AURA = 1.8;
  const SMOKE_TOP = 0.40;

  const CHAR_SIZE = 8;
  const LINE_HEIGHT = 0.95;
  const CELL_FILL = 0.45;
  const SMOOTHING = 0.6;
  const BRIGHTNESS = 1.1;
  const CHAR_GAIN = 1.0;
  const EXPOSURE = 1.0;
  const WHITE_POINT = [520.0, 1800.0];
  const NEON_SHARE = 0.45;
  const GLOW_RADII = [2, 7, 22];
  const GLOW_GAINS = [0.40, 0.36, 0.24];

  const PETAL_PINK = [242, 98, 162];
  const PETAL_DEEP = [208, 46, 124];
  const PETAL_RIM = [255, 228, 242];
  const PETAL_MIDRIB = [255, 196, 218];
  const PETAL_THROAT = [255, 232, 224];
  const PETAL_LIGHT = 0.53;
  const RIM_LIGHT = 1.0;
  const MIDRIB_LIGHT = 0.5;
  const THROAT_LIGHT = 0.30;
  const VEINS = 7;
  const VEIN_LIGHT = 0.45;

  const BUD_PINK = [238, 120, 164];
  const BUD_DEEP = [214, 74, 136];
  const BUD_LIGHT = 0.65;
  const SEAM_LIGHT = 1.4;

  const STEM_COLOR = [186, 228, 160];
  const STEM_LIGHT = 0.45;
  const LEAF_COLOR = [160, 214, 146];
  const LEAF_RIM = [236, 255, 224];
  const LEAF_LIGHT = 0.60;

  const FIBER_COLORS = [
    [214, 240, 180],
    [255, 238, 204],
    [255, 214, 168],
    [255, 192, 212],
  ];
  const FIBER_CHANCE = [0.35, 0.30, 0.20, 0.15];
  const FIBER_LIGHT = 1.1;

  const FILAMENT_COLOR = [255, 230, 222];
  const PISTIL_COLOR = [252, 238, 220];
  const FILAMENT_LIGHT = 2.4;
  const STIGMA_COLOR = [246, 214, 206];
  const ANTHER_COLORS = [
    [[104, 20, 50], [178, 52, 88]],
    [[150, 78, 34], [232, 150, 72]],
  ];

  const SMOKE_COPPER = [218, 110, 132];
  const SMOKE_ROSE = [240, 136, 182];
  const SMOKE_CREST = [255, 214, 232];
  const NEON_GLOW = [255, 105, 170];
  const KIND_GLOW = [0.22, 0.65, 0.50, 0.55, 0.45, 0.20, 2.2, 0.5];

  const SMOKE_M = 0;
  const PETAL_M = 1;
  const GREEN_M = 2;
  const FILAMENT_M = 3;
  const ANTHER_M = 4;
  const STIGMA_M = 5;
  const PISTIL_M = 7;

  // Exact ASCII brightness ramps from glowing_lilies.py
  const RAMPS = [" .,:;~", ".,:;+*#", ".,:;+*", ".:+*", ".:;+*", ".:+*", ".+*", "=+*"];
  const LUMA = [0.30, 0.59, 0.11];
  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;
  const HALF = HEIGHT / WIDTH / 2;

  function norm3(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1e-9;
    return [v[0] / l, v[1] / l, v[2] / l];
  }
  const LIGHT_DIR = norm3([-0.30, 0.60, 0.74]);

  // Seeded deterministic PRNG (algorithmic-art)
  function createRNG(seed) {
    let a = seed >>> 0;
    let spare = null;
    function next() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      random: next,
      uniform(lo, hi) { return lo + (hi - lo) * next(); },
      normal(mu = 0, sigma = 1) {
        if (spare !== null) { const v = spare; spare = null; return mu + sigma * v; }
        let u = 0, v = 0;
        while (u === 0) u = next();
        while (v === 0) v = next();
        const mag = Math.sqrt(-2.0 * Math.log(u));
        spare = mag * Math.sin(TAU * v);
        return mu + sigma * mag * Math.cos(TAU * v);
      },
      choice(probs) {
        const r = next();
        let acc = 0;
        for (let i = 0; i < probs.length; i++) { acc += probs[i]; if (r <= acc) return i; }
        return probs.length - 1;
      },
    };
  }

  function clamp(x, lo, hi) { return x < lo ? lo : x > hi ? hi : x; }
  function smoothstep(lo, hi, x) {
    const t = clamp((x - lo) / (hi - lo), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  // Exact cubic-bezier evaluator for animation-principles curves!
  function cubicBezierY(t, p1x, p1y, p2x, p2y) {
    const x = clamp(t, 0, 1);
    if (x <= 0 || x >= 1) return x;
    let u = x;
    for (let i = 0; i < 6; i++) {
      const inv = 1 - u;
      const bx = 3 * inv * inv * u * p1x + 3 * inv * u * u * p2x + u * u * u;
      const dx = 3 * inv * inv * p1x + 6 * inv * u * (p2x - p1x) + 3 * u * u * (1 - p2x);
      if (Math.abs(dx) < 1e-6) break;
      u = clamp(u - (bx - x) / dx, 0, 1);
    }
    const inv = 1 - u;
    return 3 * inv * inv * u * p1y + 3 * inv * u * u * p2y + u * u * u;
  }

  // Signature easing curves from animation-principles skill
  const easeOutExp = (t) => cubicBezierY(t, 0.16, 1.0, 0.30, 1.0);         // enter / settle
  const easeInOut = (t) => cubicBezierY(t, 0.65, 0.0, 0.35, 1.0);          // smooth reposition
  const easePetalBloom = (t) => cubicBezierY(t, 0.22, 1.24, 0.42, 1.0);    // botanical unfurl + gentle overshoot!
  const easeBudSwell = (t) => cubicBezierY(t, 0.34, 1.56, 0.64, 1.0);      // branded gentle pop

  function spike(x, power) {
    let result = 1.0, base = x, p = power;
    while (p > 0) {
      if (p & 1) result *= base;
      p >>= 1;
      if (p > 0) base *= base;
    }
    return result;
  }

  function world(x, y, z = 0.0) { return [x - 0.5, HALF - y, z]; }
  function cross3(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function matMul(A, B) {
    const C = new Float32Array(9);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        C[r * 3 + c] = A[r * 3 + 0] * B[0 * 3 + c] + A[r * 3 + 1] * B[1 * 3 + c] + A[r * 3 + 2] * B[2 * 3 + c];
      }
    }
    return C;
  }
  function matT(A) { return new Float32Array([A[0], A[3], A[6], A[1], A[4], A[7], A[2], A[5], A[8]]); }
  function vecMat(v, M) {
    return [v[0] * M[0] + v[1] * M[3] + v[2] * M[6], v[0] * M[1] + v[1] * M[4] + v[2] * M[7], v[0] * M[2] + v[1] * M[5] + v[2] * M[8]];
  }
  function matVec(M, v) {
    return [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
  }
  function rotation(axis, angle) {
    const [x, y, z] = norm3(axis);
    const c = Math.cos(angle), s = Math.sin(angle), k = 1 - c;
    return new Float32Array([
      c + x * x * k, x * y * k - z * s, x * z * k + y * s,
      y * x * k + z * s, c + y * y * k, y * z * k - x * s,
      z * x * k - y * s, z * y * k + x * s, c + z * z * k,
    ]);
  }
  function flowerFrame(axis, spin) {
    const ax = norm3(axis);
    const side = norm3(cross3(ax, [0, 0, 1]));
    const front = cross3(side, ax);
    const c = Math.cos(spin), s = Math.sin(spin);
    return new Float32Array([
      c * side[0] + s * front[0], c * side[1] + s * front[1], c * side[2] + s * front[2],
      ax[0], ax[1], ax[2],
      c * front[0] - s * side[0], c * front[1] - s * side[1], c * front[2] - s * side[2],
    ]);
  }

  function valueNoise(x, y, seed) {
    const xi = Math.floor(x), yi = Math.floor(y);
    let tx = x - xi, ty = y - yi;
    if (tx < 0) tx = 0; else if (tx > 1) tx = 1;
    if (ty < 0) ty = 0; else if (ty > 1) ty = 1;
    const fx = tx * tx * (3.0 - 2.0 * tx);
    const fy = ty * ty * (3.0 - 2.0 * ty);
    // Inline hash avoids closure allocation on every noise sample (~4x faster, identical pattern)
    const x0 = xi * 127.1, x1 = x0 + 127.1;
    const base0 = yi * 311.7 + seed * 74.7;
    const base1 = base0 + 311.7;
    let h = Math.sin(x0 + base0) * 43758.5453;
    const c00 = h - Math.floor(h);
    h = Math.sin(x1 + base0) * 43758.5453;
    const c10 = h - Math.floor(h);
    h = Math.sin(x0 + base1) * 43758.5453;
    const c01 = h - Math.floor(h);
    h = Math.sin(x1 + base1) * 43758.5453;
    const c11 = h - Math.floor(h);
    const top = c00 + (c10 - c00) * fx;
    const bot = c01 + (c11 - c01) * fx;
    return top + (bot - top) * fy;
  }
  function fbm(x, y, octaves, seed) {
    let total = 0.0, amp = 0.5, nrm = 0.0, px = x, py = y;
    for (let k = 0; k < octaves; k++) {
      total += amp * valueNoise(px, py, seed + k);
      nrm += amp;
      const nx = px * 2.03 + 1.7, ny = py * 2.03 + 9.2;
      px = nx; py = ny; amp *= 0.5;
    }
    return total / nrm;
  }
  function bezier(pts, n) {
    const out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0 : i / (n - 1), u = 1 - t;
      const b0 = u * u * u, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
      out[i * 3 + 0] = b0 * pts[0][0] + b1 * pts[1][0] + b2 * pts[2][0] + b3 * pts[3][0];
      out[i * 3 + 1] = b0 * pts[0][1] + b1 * pts[1][1] + b2 * pts[2][1] + b3 * pts[3][1];
      out[i * 3 + 2] = b0 * pts[0][2] + b1 * pts[1][2] + b2 * pts[2][2] + b3 * pts[3][2];
    }
    return out;
  }
  function gradient1D(arr, i, n) {
    if (n === 1) return [0, 0, 0];
    if (i === 0) return [arr[3] - arr[0], arr[4] - arr[1], arr[5] - arr[2]];
    if (i === n - 1) { const a = (n - 1) * 3, b = (n - 2) * 3; return [arr[a] - arr[b], arr[a + 1] - arr[b + 1], arr[a + 2] - arr[b + 2]]; }
    const p = (i - 1) * 3, nx = (i + 1) * 3;
    return [(arr[nx] - arr[p]) * 0.5, (arr[nx + 1] - arr[p + 1]) * 0.5, (arr[nx + 2] - arr[p + 2]) * 0.5];
  }
  function sheetArea(grid, rows, cols) {
    const area = new Float32Array(rows * cols);
    for (let r = 0; r < rows; r++) {
      const r0 = Math.max(0, r - 1), r1 = Math.min(rows - 1, r + 1), rScale = r === 0 || r === rows - 1 ? 1.0 : 0.5;
      for (let c = 0; c < cols; c++) {
        const c0 = Math.max(0, c - 1), c1 = Math.min(cols - 1, c + 1), cScale = c === 0 || c === cols - 1 ? 1.0 : 0.5;
        const ia = (r0 * cols + c) * 3, ib = (r1 * cols + c) * 3;
        const du = [(grid[ib] - grid[ia]) * rScale, (grid[ib + 1] - grid[ia + 1]) * rScale, (grid[ib + 2] - grid[ia + 2]) * rScale];
        const ic = (r * cols + c0) * 3, id = (r * cols + c1) * 3;
        const dv = [(grid[id] - grid[ic]) * cScale, (grid[id + 1] - grid[ic + 1]) * cScale, (grid[id + 2] - grid[ic + 2]) * cScale];
        const cr = cross3(du, dv);
        area[r * cols + c] = Math.hypot(cr[0], cr[1], cr[2]);
      }
    }
    return area;
  }
  function buildTube(path, radii, around) {
    const n = path.length / 3, total = n * around;
    const pos = new Float32Array(total * 3), nrm = new Float32Array(total * 3), area = new Float32Array(total);
    for (let i = 0; i < n; i++) {
      const g = gradient1D(path, i, n), seg = Math.hypot(g[0], g[1], g[2]), tan = norm3(g);
      const ref = Math.abs(tan[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
      const side = norm3(cross3(tan, ref)), up = cross3(tan, side);
      const rad = typeof radii === "number" ? radii : radii[i], aCell = (seg * rad * TAU) / around;
      const px = path[i * 3], py = path[i * 3 + 1], pz = path[i * 3 + 2];
      for (let j = 0; j < around; j++) {
        const ang = (j / around) * TAU, ca = Math.cos(ang), sa = Math.sin(ang);
        const nx = ca * side[0] + sa * up[0], ny = ca * side[1] + sa * up[1], nz = ca * side[2] + sa * up[2];
        const idx = i * around + j;
        pos[idx * 3] = px + rad * nx; pos[idx * 3 + 1] = py + rad * ny; pos[idx * 3 + 2] = pz + rad * nz;
        nrm[idx * 3] = nx; nrm[idx * 3 + 1] = ny; nrm[idx * 3 + 2] = nz;
        area[idx] = aCell;
      }
    }
    return { pos, nrm, area };
  }
  function interp1(knots, vals, x) {
    if (x <= knots[0]) return vals[0];
    const last = knots.length - 1;
    if (x >= knots[last]) return vals[last];
    for (let i = 0; i < last; i++) {
      if (x <= knots[i + 1]) return vals[i] + (vals[i + 1] - vals[i]) * ((x - knots[i]) / (knots[i + 1] - knots[i]));
    }
    return vals[last];
  }
  function boxBlurChannel(src, dst, w, h, ch, radius, horiz) {
    if (radius <= 0) { for (let i = 0; i < w * h; i++) dst[i * 3 + ch] = src[i * 3 + ch]; return; }
    const win = 2 * radius + 1;
    if (horiz) {
      for (let y = 0; y < h; y++) {
        let sum = 0; const row = y * w;
        for (let x = -radius; x <= radius; x++) if (x >= 0 && x < w) sum += src[(row + x) * 3 + ch];
        for (let x = 0; x < w; x++) {
          dst[(row + x) * 3 + ch] = sum / win;
          const outX = x - radius, inX = x + radius + 1;
          if (outX >= 0 && outX < w) sum -= src[(row + outX) * 3 + ch];
          if (inX >= 0 && inX < w) sum += src[(row + inX) * 3 + ch];
        }
      }
    } else {
      for (let x = 0; x < w; x++) {
        let sum = 0;
        for (let y = -radius; y <= radius; y++) if (y >= 0 && y < h) sum += src[(y * w + x) * 3 + ch];
        for (let y = 0; y < h; y++) {
          dst[(y * w + x) * 3 + ch] = sum / win;
          const outY = y - radius, inY = y + radius + 1;
          if (outY >= 0 && outY < h) sum -= src[(outY * w + x) * 3 + ch];
          if (inY >= 0 && inY < h) sum += src[(inY * w + x) * 3 + ch];
        }
      }
    }
  }
  function softGlowRGB(src, w, h, radius) {
    let a = new Float32Array(src), b = new Float32Array(w * h * 3);
    for (const horiz of [false, true, false, true]) {
      for (let c = 0; c < 3; c++) boxBlurChannel(a, b, w, h, c, radius, horiz);
      const tmp = a; a = b; b = tmp;
    }
    return a;
  }
  function softGlow1(src, w, h, radius) {
    let a = new Float32Array(src), b = new Float32Array(w * h);
    const win = 2 * radius + 1;
    for (const horiz of [false, true, false, true]) {
      if (horiz) {
        for (let y = 0; y < h; y++) {
          let sum = 0; const row = y * w;
          for (let x = -radius; x <= radius; x++) if (x >= 0 && x < w) sum += a[row + x];
          for (let x = 0; x < w; x++) {
            b[row + x] = sum / win;
            const outX = x - radius, inX = x + radius + 1;
            if (outX >= 0 && outX < w) sum -= a[row + outX];
            if (inX >= 0 && inX < w) sum += a[row + inX];
          }
        }
      } else {
        for (let x = 0; x < w; x++) {
          let sum = 0;
          for (let y = -radius; y <= radius; y++) if (y >= 0 && y < h) sum += a[y * w + x];
          for (let y = 0; y < h; y++) {
            b[y * w + x] = sum / win;
            const outY = y - radius, inY = y + radius + 1;
            if (outY >= 0 && outY < h) sum -= a[outY * w + x];
            if (inY >= 0 && inY < h) sum += a[inY * w + x];
          }
        }
      }
      const tmp = a; a = b; b = tmp;
    }
    return a;
  }

  function petalColor(s, v) {
    const a = Math.abs(v);
    const deep = Math.exp(-Math.pow((a - 0.45) / 0.26, 2)) * smoothstep(0.12, 0.45, s) * smoothstep(1.0, 0.65, s);
    let r = PETAL_PINK[0] + (PETAL_DEEP[0] - PETAL_PINK[0]) * (0.75 * deep);
    let g = PETAL_PINK[1] + (PETAL_DEEP[1] - PETAL_PINK[1]) * (0.75 * deep);
    let b = PETAL_PINK[2] + (PETAL_DEEP[2] - PETAL_PINK[2]) * (0.75 * deep);
    const midrib = Math.exp(-Math.pow(v / 0.07, 2)) * smoothstep(0.95, 0.30, s);
    const throat = smoothstep(0.30, 0.04, s);
    const rim = Math.max(smoothstep(0.93, 1.0, a), smoothstep(0.96, 1.0, s));
    const sgn = v > 0 ? 1 : v < 0 ? -1 : 0;
    const vein = spike(0.5 + 0.5 * Math.cos(Math.PI * VEINS * v + 2.5 * s * sgn), 12) * smoothstep(0.08, 0.30, s) * smoothstep(0.98, 0.70, s);
    const mv = Math.max(0.6 * midrib, 0.7 * vein);
    r += (PETAL_MIDRIB[0] - r) * mv; g += (PETAL_MIDRIB[1] - g) * mv; b += (PETAL_MIDRIB[2] - b) * mv;
    r += (PETAL_THROAT[0] - r) * throat; g += (PETAL_THROAT[1] - g) * throat; b += (PETAL_THROAT[2] - b) * throat;
    r += (PETAL_RIM[0] - r) * rim; g += (PETAL_RIM[1] - g) * rim; b += (PETAL_RIM[2] - b) * rim;
    const light = PETAL_LIGHT * (0.75 + 0.5 * smoothstep(0.2, 0.9, a)) + RIM_LIGHT * rim + MIDRIB_LIGHT * midrib + THROAT_LIGHT * throat + VEIN_LIGHT * vein;
    return [r * light, g * light, b * light];
  }

  // Build lily with INDIVIDUAL sculpted petals (petals[0..5]) so each unfurls separately!
  function buildLily(spec, rng, detail) {
    const [x, y, z, axis, size, spin, nodDeg, shine, glow, antherIdx, stamenAxis] = spec;
    const sSteps = Math.max(16, Math.round(PETAL_STEPS[0] * detail));
    const vSteps = Math.max(16, Math.round(PETAL_STEPS[1] * detail));
    const center = world(x, y, z);
    const frame = flowerFrame(axis, spin * DEG);
    const antherCols = ANTHER_COLORS[antherIdx];
    const lean = rng.uniform(0, TAU);
    const nod = rotation([Math.cos(lean), 0.0, Math.sin(lean)], nodDeg * DEG);

    const STEPS = 240;
    const knots = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
    const sinC = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const cosC = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const rC = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const hC = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const stepLen = 1.0 / STEPS;
    for (let k = 0; k < 2; k++) {
      let rAcc = 0.05, hAcc = 0.0;
      for (let i = 0; i <= STEPS; i++) {
        const th = interp1(knots, PETAL_PROFILE[k], i / STEPS) * DEG;
        const si = Math.sin(th), co = Math.cos(th);
        sinC[k][i] = si; cosC[k][i] = co;
        rAcc += si * stepLen; hAcc += co * stepLen;
        rC[k][i] = rAcc; hC[k][i] = hAcc;
      }
    }

    const petals = [];
    for (let k = 0; k < 6; k++) {
      const kind = k % 2; // 1 = outer sepal (opens FIRST!), 0 = inner petal
      const width = kind ? SEPAL_WIDTH : PETAL_WIDTH;
      const phi = (TAU * k) / 6 + rng.uniform(-0.06, 0.06);
      const cPhi = Math.cos(phi), sPhi = Math.sin(phi);
      const wRnd = rng.uniform(0, TAU);
      const count = sSteps * vSteps;
      const localPos = new Float32Array(count * 3);
      const color = new Float32Array(count * 3);

      for (let si = 0; si < sSteps; si++) {
        const s = si / (sSteps - 1);
        const stepIdx = Math.round(s * STEPS);
        const shape = Math.pow(Math.max(Math.sin(Math.PI * Math.pow(0.07 + 0.93 * s, 0.95)), 0.0), 0.80);
        const rk = rC[kind][stepIdx], hk = hC[kind][stepIdx], sk = sinC[kind][stepIdx], ck = cosC[kind][stepIdx];
        for (let vi = 0; vi < vSteps; vi++) {
          const v = -1 + (2 * vi) / (vSteps - 1);
          const sgn = v > 0 ? 1 : v < 0 ? -1 : 0;
          const wave = 17 * s + wRnd + 1.2 * sgn;
          let lift = (PETAL_CUP * v * v - 0.055 * Math.exp(-Math.pow(v / 0.16, 2))) * (shape * width / 0.29);
          lift += PETAL_RUFFLE * Math.sin(wave) * Math.pow(Math.abs(v), 2.5) * shape;
          const radial = rk - lift * ck;
          const height = hk + lift * sk;
          const across = v * shape * width * PETAL_SPREAD;
          const idx = si * vSteps + vi;
          localPos[idx * 3] = (radial * cPhi - across * sPhi) * size;
          localPos[idx * 3 + 1] = height * size;
          localPos[idx * 3 + 2] = (radial * sPhi + across * cPhi) * size;
          const shimmer = fbm(s * 5.0 + 3.1 * k, v * 2.2 + 7.0 * k, 3, 50 + k);
          const caustic = 1 + CAUSTIC * spike(0.5 + 0.5 * Math.cos(TAU * 4 * shimmer - CAUSTIC_ANGLE), CAUSTIC_SHARPNESS);
          const pc = petalColor(s, v);
          color[idx * 3] = pc[0] * caustic; color[idx * 3 + 1] = pc[1] * caustic; color[idx * 3 + 2] = pc[2] * caustic;
        }
      }

      // Track tip direction in local space for true radial petal unfurling!
      const tipIdx = ((sSteps - 1) * vSteps + (vSteps >> 1)) * 3;
      petals.push({
        k, isSepal: kind === 1, phi,
        localPos, color, area: sheetArea(localPos, sSteps, vSteps), count,
        tipLocal: [localPos[tipIdx], localPos[tipIdx + 1], localPos[tipIdx + 2]],
      });
    }

    const up = norm3(matVec(frame, stamenAxis));
    const side = norm3(cross3(up, [0, 0, 1]));
    const ahead = cross3(up, side);
    const linePosArr = [], lineColArr = [], lineAreaArr = [];
    const antherPosArr = [], antherNrmArr = [], antherKindArr = [];
    for (let k = 0; k < 7; k++) {
      const pistil = k === 6;
      const angle = (TAU * (k + 0.5)) / 6 + rng.uniform(-0.15, 0.15);
      const out = [Math.cos(angle) * side[0] + Math.sin(angle) * ahead[0], Math.cos(angle) * side[1] + Math.sin(angle) * ahead[1], Math.cos(angle) * side[2] + Math.sin(angle) * ahead[2]];
      const reach = pistil ? PISTIL_REACH : FILAMENT_REACH * rng.uniform(0.92, 1.05);
      const spread = pistil ? 0.10 : FILAMENT_SPREAD * rng.uniform(0.85, 1.1);
      const path = bezier([
        [up[0] * 0.05, up[1] * 0.05, up[2] * 0.05],
        [up[0] * reach * 0.4 + out[0] * 0.17 * spread, up[1] * reach * 0.4 + out[1] * 0.17 * spread, up[2] * reach * 0.4 + out[2] * 0.17 * spread],
        [up[0] * reach * 0.8 + out[0] * 0.38 * spread, up[1] * reach * 0.8 + out[1] * 0.38 * spread, up[2] * reach * 0.8 + out[2] * 0.38 * spread],
        [up[0] * reach + out[0] * spread, up[1] * reach + out[1] * spread, up[2] * reach + out[2] * spread],
      ], 48);
      const radii = new Float32Array(48);
      for (let i = 0; i < 48; i++) radii[i] = pistil ? 0.016 + 0.006 * (i / 47) : 0.012 - 0.004 * (i / 47);
      const tb = buildTube(path, radii, 10);
      const col = pistil ? PISTIL_COLOR : FILAMENT_COLOR;
      for (let i = 0; i < tb.area.length; i++) {
        linePosArr.push(tb.pos[i * 3], tb.pos[i * 3 + 1], tb.pos[i * 3 + 2]);
        lineAreaArr.push(tb.area[i] * FILAMENT_LIGHT * size * size);
        lineColArr.push(col[0], col[1], col[2]);
      }
      for (let i = 4; i < 48; i++) {
        antherPosArr.push(path[i * 3], path[i * 3 + 1], path[i * 3 + 2]);
        antherNrmArr.push(0, 0, 0);
        antherKindArr.push(pistil ? PISTIL_M : FILAMENT_M);
      }
      const endP = [path[47 * 3], path[47 * 3 + 1], path[47 * 3 + 2]];
      if (pistil) {
        for (let i = 0; i < 700; i++) {
          const b = norm3([rng.normal(), rng.normal(), rng.normal()]);
          const lobe = 1.0 + 0.22 * Math.cos(3 * Math.atan2(b[2], b[0]));
          antherPosArr.push(endP[0] + b[0] * 0.040 * lobe, endP[1] + b[1] * 0.026 * lobe, endP[2] + b[2] * 0.040 * lobe);
          antherNrmArr.push(b[0], b[1], b[2]);
          antherKindArr.push(STIGMA_M);
        }
      } else {
        const pPrev = [path[42 * 3], path[42 * 3 + 1], path[42 * 3 + 2]];
        const tan = norm3([endP[0] - pPrev[0], endP[1] - pPrev[1], endP[2] - pPrev[2]]);
        const bar = new Float32Array(18 * 3), bRad = new Float32Array(18);
        for (let i = 0; i < 18; i++) {
          const al = -1 + (2 * i) / 17;
          bar[i * 3] = endP[0] + 0.5 * ANTHER_LENGTH * al * tan[0] + 0.015 * al * al * out[0];
          bar[i * 3 + 1] = endP[1] + 0.5 * ANTHER_LENGTH * al * tan[1] + 0.015 * al * al * out[1];
          bar[i * 3 + 2] = endP[2] + 0.5 * ANTHER_LENGTH * al * tan[2] + 0.015 * al * al * out[2];
          bRad[i] = ANTHER_RADIUS * Math.sqrt(clamp(1.15 - al * al, 0, 1));
        }
        const at = buildTube(bar, bRad, 12);
        for (let i = 0; i < at.area.length; i++) {
          antherPosArr.push(at.pos[i * 3], at.pos[i * 3 + 1], at.pos[i * 3 + 2]);
          antherNrmArr.push(at.nrm[i * 3], at.nrm[i * 3 + 1], at.nrm[i * 3 + 2]);
          antherKindArr.push(ANTHER_M);
        }
      }
    }
    const lineColor = new Float32Array(lineColArr.length);
    for (let i = 0; i < lineAreaArr.length; i++) {
      lineColor[i * 3] = lineColArr[i * 3] * lineAreaArr[i];
      lineColor[i * 3 + 1] = lineColArr[i * 3 + 1] * lineAreaArr[i];
      lineColor[i * 3 + 2] = lineColArr[i * 3 + 2] * lineAreaArr[i];
    }

    return {
      center, size, frame, nod, shine, glow, antherCols, petals,
      axis,
      linePos: new Float32Array(linePosArr), lineColor,
      antherPos: new Float32Array(antherPosArr), antherNrm: new Float32Array(antherNrmArr), antherKind: new Uint8Array(antherKindArr),
    };
  }

  function buildBud(rng, detail, basePt, axisVec, length, radius, nodDeg) {
    const base = world(...basePt);
    const frame = flowerFrame(axisVec, 0.0);
    const lean = rng.uniform(0, TAU);
    const nod = rotation([Math.cos(lean), 0.0, Math.sin(lean)], nodDeg * DEG);
    const sn = Math.round(130 * detail), an = Math.round(110 * detail);
    const pos = new Float32Array(sn * an * 3);
    const color = new Float32Array(sn * an * 3);
    for (let si = 0; si < sn; si++) {
      const s = si / (sn - 1);
      for (let ai = 0; ai < an; ai++) {
        const a = (ai / an) * TAU;
        const twist = a + BUD_TWIST * DEG * s;
        const lobes = 1 + 0.08 * Math.cos(3 * twist);
        const r = radius * Math.max(Math.pow(Math.max(Math.sin(Math.PI * Math.pow(s, 1.6)), 0), 0.7) * lobes, 0.14 * (1 - s));
        const wp = vecMat([r * Math.cos(a), s * length, r * Math.sin(a)], frame);
        const idx = si * an + ai;
        pos[idx * 3] = wp[0]; pos[idx * 3 + 1] = wp[1]; pos[idx * 3 + 2] = wp[2];
        const seam = Math.exp(-(1 + Math.cos(3 * twist)) / 0.05);
        const t1 = smoothstep(0.25, 0.85, s);
        let cr = BUD_DEEP[0] + (BUD_PINK[0] - BUD_DEEP[0]) * t1;
        let cg = BUD_DEEP[1] + (BUD_PINK[1] - BUD_DEEP[1]) * t1;
        let cb = BUD_DEEP[2] + (BUD_PINK[2] - BUD_DEEP[2]) * t1;
        const t2 = Math.max(seam, smoothstep(0.88, 1.0, s));
        cr += (PETAL_RIM[0] - cr) * t2; cg += (PETAL_RIM[1] - cg) * t2; cb += (PETAL_RIM[2] - cb) * t2;
        const t3 = smoothstep(0.14, 0.03, s);
        cr += (STEM_COLOR[0] - cr) * t3; cg += (STEM_COLOR[1] - cg) * t3; cb += (STEM_COLOR[2] - cb) * t3;
        const lt = BUD_LIGHT * (1 + SEAM_LIGHT * seam + 0.8 * smoothstep(0.86, 1.0, s));
        color[idx * 3] = cr * lt; color[idx * 3 + 1] = cg * lt; color[idx * 3 + 2] = cb * lt;
      }
    }
    return { base, nod, pos, color, area: sheetArea(pos, sn, an), count: sn * an };
  }

  function buildGreenery(rng, detail) {
    const posList = [], colList = [], areaList = [];
    for (const [pts, radius] of STEMS) {
      const around = Math.max(10, Math.round(22 * detail));
      const path = bezier(pts.map(([x, y]) => world(x, y, STEM_DEPTH)), Math.round(220 * detail));
      const tb = buildTube(path, radius, around);
      for (let i = 0; i < tb.area.length; i++) {
        posList.push(tb.pos[i * 3], tb.pos[i * 3 + 1], tb.pos[i * 3 + 2]);
        colList.push(STEM_COLOR[0] * STEM_LIGHT, STEM_COLOR[1] * STEM_LIGHT, STEM_COLOR[2] * STEM_LIGHT);
        areaList.push(tb.area[i]);
      }
    }
    for (const [pts, width, twistDeg, depth] of LEAVES) {
      const n = Math.round(140 * detail), m = Math.max(8, Math.round(16 * detail));
      const path = bezier(pts.map(([x, y]) => world(x, y, depth)), n);
      const grid = new Float32Array(n * m * 3);
      for (let i = 0; i < n; i++) {
        const s = i / (n - 1), tan = norm3(gradient1D(path, i, n));
        const side0 = norm3(cross3(tan, [0, 0, 1])), nrm0 = cross3(tan, side0);
        const tr = twistDeg * DEG * s, ct = Math.cos(tr), st = Math.sin(tr);
        const side = [ct * side0[0] + st * nrm0[0], ct * side0[1] + st * nrm0[1], ct * side0[2] + st * nrm0[2]];
        const nrm = [ct * nrm0[0] - st * side0[0], ct * nrm0[1] - st * side0[1], ct * nrm0[2] - st * side0[2]];
        const half = width * Math.pow(Math.max(Math.sin(Math.PI * Math.pow(s, 0.8)), 0), 0.7);
        const px = path[i * 3], py = path[i * 3 + 1], pz = path[i * 3 + 2];
        for (let j = 0; j < m; j++) {
          const v = -1 + (2 * j) / (m - 1), across = v * half, fold = LEAF_FOLD * Math.abs(across);
          const idx = i * m + j;
          grid[idx * 3] = px + across * side[0] + fold * nrm[0];
          grid[idx * 3 + 1] = py + across * side[1] + fold * nrm[1];
          grid[idx * 3 + 2] = pz + across * side[2] + fold * nrm[2];
          posList.push(grid[idx * 3], grid[idx * 3 + 1], grid[idx * 3 + 2]);
          const rim = smoothstep(0.70, 1.0, Math.abs(v)), mid = Math.exp(-Math.pow(v / 0.12, 2));
          const lt = LEAF_LIGHT * (1 + 1.6 * rim + 0.6 * mid);
          colList.push((LEAF_COLOR[0] + (LEAF_RIM[0] - LEAF_COLOR[0]) * rim) * lt, (LEAF_COLOR[1] + (LEAF_RIM[1] - LEAF_COLOR[1]) * rim) * lt, (LEAF_COLOR[2] + (LEAF_RIM[2] - LEAF_COLOR[2]) * rim) * lt);
        }
      }
      const ga = sheetArea(grid, n, m);
      for (let i = 0; i < ga.length; i++) areaList.push(ga[i]);
    }
    for (let i = 0; i < FIBERS; i++) {
      const n = Math.round(260 * detail);
      const tgt0 = FIBER_TARGETS[i % FIBER_TARGETS.length];
      const tgt = [tgt0[0] + rng.normal(0, 0.035), tgt0[1] + rng.normal(0, 0.035)];
      const root = [FIBER_ROOT[0] + rng.normal(0, 0.018), FIBER_ROOT[1]];
      const lift = [rng.normal(0, 0.05), -rng.uniform(0.25, 0.5)];
      const bend = [rng.normal(0, 0.10), rng.uniform(0.08, 0.3)];
      const depth = rng.uniform(-0.06, 0.06);
      const path = bezier([world(root[0], root[1], depth), world(root[0] + lift[0], root[1] + lift[1], depth), world(tgt[0] + bend[0], tgt[1] + bend[1], depth), world(tgt[0], tgt[1], depth)], n);
      const wAmp = rng.uniform(0.008, 0.035), wFreq = rng.uniform(1.0, 2.6), wPhase = rng.uniform(0, TAU);
      const fBase = FIBER_LIGHT * Math.pow(rng.uniform(0.15, 1.0), 1.6);
      const fCol = FIBER_COLORS[rng.choice(FIBER_CHANCE)];
      rng.random(); rng.random();
      const curved = new Float32Array(n * 3);
      for (let k = 0; k < n; k++) {
        const u = k / (n - 1), tan = norm3(gradient1D(path, k, n));
        const w = wAmp * Math.sin(TAU * wFreq * u + wPhase) * Math.sin(Math.PI * u);
        curved[k * 3] = path[k * 3] - tan[1] * w;
        curved[k * 3 + 1] = path[k * 3 + 1] + tan[0] * w;
        curved[k * 3 + 2] = path[k * 3 + 2];
      }
      for (let k = 0; k < n; k++) {
        const u = k / (n - 1), g = gradient1D(curved, k, n), seg = Math.hypot(g[0], g[1], g[2]);
        const strength = fBase * smoothstep(1.0, 0.75, u) * smoothstep(0.0, 0.1, u);
        posList.push(curved[k * 3], curved[k * 3 + 1], curved[k * 3 + 2]);
        colList.push(fCol[0] * strength, fCol[1] * strength, fCol[2] * strength);
        areaList.push(seg * FIBER_WIDTH);
      }
    }
    return { pos: new Float32Array(posList), color: new Float32Array(colList), area: new Float32Array(areaList), count: areaList.length };
  }

  async function buildSmoke(cols, rows, unitX, unitY, aura, yieldFn) {
    const out = new Float32Array(cols * rows * 3);
    const cAng = Math.cos(SMOKE_ANGLE), sAng = Math.sin(SMOKE_ANGLE);
    let sliceStart = performance.now();
    for (let r = 0; r < rows; r++) {
      if (yieldFn && r > 0 && performance.now() - sliceStart >= 6) {
        await yieldFn();
        sliceStart = performance.now();
      }
      const y = HALF + ((r + 0.5) * unitY - HALF) * VIEW_WIDTH;
      const envTop = SMOKE_TOP * smoothstep(0.50, 0.0, y);
      const envBot = smoothstep(1.95, 1.40, y);
      for (let c = 0; c < cols; c++) {
        const x = 0.5 + ((c + 0.5) * unitX - 0.5) * VIEW_WIDTH;
        const idx = r * cols + c;
        const w1 = fbm(x * 1.6, y * 1.6, 4, 21), w2 = fbm(x * 1.6 + 5.2, y * 1.6 + 1.3, 4, 23);
        const n0 = fbm(x * 1.8 + 1.4 * w1, y * 0.7 + 1.2 * w2, 5, 25);
        const n1 = fbm(x * 2.4 + 1.6 * w2, y * 0.55 - 0.8 * w1, 4, 29);
        const q1 = fbm(x * 2.0, y * 2.0, 3, 31) - 0.5, q2 = fbm(x * 2.0 + 3.3, y * 2.0, 3, 37) - 0.5;
        const r0 = fbm(x * 3.0 + 2.0 * w2, y * 2.4, 3, 45), r1 = fbm(x * 3.6, y * 3.0 + 2.0 * w1, 3, 47);
        const density = smoothstep(SMOKE_COVER[0], SMOKE_COVER[1], fbm(x * 1.1 + 0.6 * w1, y * 0.8, 4, 41));
        const envelope = SMOKE_AURA * Math.pow(aura[idx], 0.8) * envBot + envTop;
        const tint = smoothstep(0.35, 0.65, fbm(x * 2.0 + 9.0, y * 2.0, 3, 43));
        const colR = (SMOKE_COPPER[0] + (SMOKE_ROSE[0] - SMOKE_COPPER[0]) * tint) / 255.0;
        const colG = (SMOKE_COPPER[1] + (SMOKE_ROSE[1] - SMOKE_COPPER[1]) * tint) / 255.0;
        const colB = (SMOKE_COPPER[2] + (SMOKE_ROSE[2] - SMOKE_COPPER[2]) * tint) / 255.0;
        const a = TAU * SMOKE_LINES[0] * n0 + 1.2 * (q1 * cAng + q2 * sAng) - SMOKE_ANGLE;
        const b = TAU * SMOKE_LINES[1] * n1 + 0.8 * (q2 * cAng - q1 * sAng) - 2 * SMOKE_ANGLE;
        const gateA = smoothstep(0.25, 0.95, 0.5 + 0.5 * Math.cos(TAU * 2 * r0 + SMOKE_ANGLE));
        const gateB = smoothstep(0.25, 0.95, 0.5 + 0.5 * Math.cos(TAU * 2 * r1 - SMOKE_ANGLE));
        const wave = 0.5 + 0.5 * Math.cos(a);
        const veil = (0.5 + 0.5 * gateA) * smoothstep(0.50, 0.95, wave);
        const edge = (0.3 + 0.7 * gateA) * Math.exp(-Math.pow((wave - 0.55) / 0.07, 2));
        const wisp = (0.2 + 0.8 * veil) * gateB * spike(0.5 + 0.5 * Math.cos(b), SMOKE_SHARPNESS);
        const strength = SMOKE_LIGHT * density * envelope * (SMOKE_VEIL * veil + SMOKE_EDGE * edge + SMOKE_WISP * wisp + SMOKE_HAZE);
        const crestW = Math.min(0.8 * (edge + wisp), 0.6);
        out[idx * 3] = (colR + (SMOKE_CREST[0] / 255.0 - colR) * crestW) * strength;
        out[idx * 3 + 1] = (colG + (SMOKE_CREST[1] / 255.0 - colG) * crestW) * strength;
        out[idx * 3 + 2] = (colB + (SMOKE_CREST[2] / 255.0 - colB) * crestW) * strength;
      }
    }
    return out;
  }

  function percentile(arr, p) {
    const sorted = Float32Array.from(arr).sort();
    return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
  }

  async function renderLayerCanvas(cfg, yieldFn) {
    const { cols, rows, cellW, cellH, gridW, gridH, atlas, rampIdx, blankIdx, lightIn, grpLuma, opaqueList } = cfg;
    const outW = cfg.outW || WIDTH;
    const outH = cfg.outH || HEIGHT;
    const count = cols * rows;
    let sliceStart = performance.now();
    const maybeYield = async () => {
      if (yieldFn && performance.now() - sliceStart >= 6) {
        await yieldFn();
        sliceStart = performance.now();
      }
    };

    const soft1 = new Float32Array(count * 3), soft2 = new Float32Array(count * 3);
    for (let c = 0; c < 3; c++) boxBlurChannel(lightIn, soft1, cols, rows, c, 1, false);
    for (let c = 0; c < 3; c++) boxBlurChannel(soft1, soft2, cols, rows, c, 1, true);
    const light = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) light[i] = lightIn[i] + SMOOTHING * (soft2[i] - lightIn[i]);
    await maybeYield();

    const color = new Float32Array(count * 3), kind = new Uint8Array(count);
    for (let i = 0; i < count; i++) {
      const lr = light[i * 3], lg = light[i * 3 + 1], lb = light[i * 3 + 2];
      const luma = lr * LUMA[0] + lg * LUMA[1] + lb * LUMA[2];
      const shown = 255.0 * (1.0 - Math.exp(-luma * (EXPOSURE / 255.0)));
      const ratio = shown / Math.max(luma, 1e-3);
      const wp = 0.85 * smoothstep(WHITE_POINT[0], WHITE_POINT[1], luma);
      color[i * 3] = clamp(lr * ratio + (shown - lr * ratio) * wp, 0, 255);
      color[i * 3 + 1] = clamp(lg * ratio + (shown - lg * ratio) * wp, 0, 255);
      color[i * 3 + 2] = clamp(lb * ratio + (shown - lb * ratio) * wp, 0, 255);
      let bestK = 0, bestV = grpLuma[i];
      for (let g = 1; g < 4; g++) { const v = grpLuma[g * count + i]; if (v > bestV) { bestV = v; bestK = g; } }
      kind[i] = bestK;
    }

    if (opaqueList) {
      for (const cellMap of opaqueList) {
        const cnts = Array.from(cellMap.values(), (v) => v.cnt).sort((a, b) => a - b);
        const p70 = Math.max(1.0, cnts[Math.floor(cnts.length * 0.7)] || 1.0);
        for (const [ci, e] of cellMap.entries()) {
          const cover = clamp(e.cnt / p70, 0.3, 1.0);
          const alpha = (e.pk === ANTHER_M || e.pk === STIGMA_M) ? ANTHER_BLEND * cover : 1.0;
          const under = color[ci * 3] * LUMA[0] + color[ci * 3 + 1] * LUMA[1] + color[ci * 3 + 2] * LUMA[2];
          const sLuma = e.col[0] * LUMA[0] + e.col[1] * LUMA[1] + e.col[2] * LUMA[2];
          const lift = e.pk === ANTHER_M ? clamp((ANTHER_LIFT * under) / Math.max(sLuma, 1.0), 1.0, 2.2) : 1.0;
          for (let c = 0; c < 3; c++) color[ci * 3 + c] += alpha * (Math.min(e.col[c] * lift, 255) - color[ci * 3 + c]);
          if (alpha > 0.35) kind[ci] = e.pk;
        }
      }
    }

    const emit = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const cr = color[i * 3], cg = color[i * 3 + 1], cb = color[i * 3 + 2];
      const lNorm = (cr * LUMA[0] + cg * LUMA[1] + cb * LUMA[2]) / 255.0;
      const gW = KIND_GLOW[kind[i]];
      emit[i * 3] = (cr + (NEON_GLOW[0] * lNorm - cr) * NEON_SHARE) * gW;
      emit[i * 3 + 1] = (cg + (NEON_GLOW[1] * lNorm - cg) * NEON_SHARE) * gW;
      emit[i * 3 + 2] = (cb + (NEON_GLOW[2] * lNorm - cb) * NEON_SHARE) * gW;
    }
    await maybeYield();

    const gRows = (rows >> 1) << 1, gCols = (cols >> 1) << 1, hw = gCols >> 1, hh = gRows >> 1;
    const half = new Float32Array(hw * hh * 3);
    for (let r = 0; r < hh; r++) {
      for (let c = 0; c < hw; c++) {
        for (let ch = 0; ch < 3; ch++) {
          const i00 = ((r * 2) * cols + c * 2) * 3 + ch, i01 = ((r * 2) * cols + c * 2 + 1) * 3 + ch;
          const i10 = ((r * 2 + 1) * cols + c * 2) * 3 + ch, i11 = ((r * 2 + 1) * cols + c * 2 + 1) * 3 + ch;
          half[(r * hw + c) * 3 + ch] = (emit[i00] + emit[i01] + emit[i10] + emit[i11]) * 0.25;
        }
      }
    }
    const g1 = softGlowRGB(half, hw, hh, Math.max(1, Math.floor(GLOW_RADII[1] / 2)));
    await maybeYield();
    const g2 = softGlowRGB(half, hw, hh, Math.max(1, Math.floor(GLOW_RADII[2] / 2)));
    await maybeYield();
    const glowFine = softGlowRGB(emit, cols, rows, GLOW_RADII[0]);
    const glowR = new Uint8Array(count), glowG = new Uint8Array(count), glowB = new Uint8Array(count), glowA = new Uint8Array(count);
    for (let r = 0; r < rows; r++) {
      const hr = r < gRows ? r >> 1 : hh - 1;
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const i3 = i * 3;
        let gr = GLOW_GAINS[0] * glowFine[i3];
        let gg = GLOW_GAINS[0] * glowFine[i3 + 1];
        let gb = GLOW_GAINS[0] * glowFine[i3 + 2];
        if (r < gRows && c < gCols) {
          const hi = (hr * hw + (c >> 1)) * 3;
          gr += GLOW_GAINS[1] * g1[hi] + GLOW_GAINS[2] * g2[hi];
          gg += GLOW_GAINS[1] * g1[hi + 1] + GLOW_GAINS[2] * g2[hi + 1];
          gb += GLOW_GAINS[1] * g1[hi + 2] + GLOW_GAINS[2] * g2[hi + 2];
        }
        const rr = gr > 255 ? 255 : gr < 0 ? 0 : gr | 0;
        const ggI = gg > 255 ? 255 : gg < 0 ? 0 : gg | 0;
        const bb = gb > 255 ? 255 : gb < 0 ? 0 : gb | 0;
        glowR[i] = rr; glowG[i] = ggI; glowB[i] = bb;
        const mx = rr > ggI ? (rr > bb ? rr : bb) : (ggI > bb ? ggI : bb);
        glowA[i] = mx * 1.4 > 255 ? 255 : (mx * 1.4) | 0;
      }
    }
    await maybeYield();

    const outCv = document.createElement("canvas");
    outCv.width = outW; outCv.height = outH;
    const oCtx = outCv.getContext("2d");
    const img = oCtx.createImageData(gridW, gridH);
    const outData = img.data;

    // Pure CPU bilinear glow upscale + integer-masked ASCII glyph blit (zero GPU readback stall!)
    const invCellW = 1 / cellW;
    const invCellH = 1 / cellH;
    const maxC = cols - 1, maxR = rows - 1;
    const rowLUT = new Int32Array(gridH);
    const rowFrac = new Float32Array(gridH);
    for (let y = 0; y < gridH; y++) {
      const sy = Math.max(0, Math.min(maxR, (y + 0.5) * invCellH - 0.5));
      const r0 = sy | 0;
      rowLUT[y] = r0;
      rowFrac[y] = sy - r0;
    }
    const colLUT = new Int32Array(gridW);
    const colFrac = new Float32Array(gridW);
    for (let x = 0; x < gridW; x++) {
      const sx = Math.max(0, Math.min(maxC, (x + 0.5) * invCellW - 0.5));
      const c0 = sx | 0;
      colLUT[x] = c0;
      colFrac[x] = sx - c0;
    }

    for (let r = 0; r < rows; r++) {
      if (yieldFn && r > 0 && (r & 3) === 0) await maybeYield();
      const py0 = r * cellH;
      const pyEnd = py0 + cellH;
      // 1) Write smooth bilinear glow for this strip of scanlines
      for (let y = py0; y < pyEnd; y++) {
        const r0 = rowLUT[y], r1 = r0 < maxR ? r0 + 1 : maxR;
        const fy = rowFrac[y], ify = 1 - fy;
        const srcR0 = r0 * cols, srcR1 = r1 * cols;
        const dstRow = y * gridW;
        for (let x = 0; x < gridW; x++) {
          const c0 = colLUT[x], c1 = c0 < maxC ? c0 + 1 : maxC;
          const fx = colFrac[x], ifx = 1 - fx;
          const w00 = ifx * ify, w10 = fx * ify, w01 = ifx * fy, w11 = fx * fy;
          const i00 = srcR0 + c0, i10 = srcR0 + c1, i01 = srcR1 + c0, i11 = srcR1 + c1;
          const di = (dstRow + x) * 4;
          outData[di] = (glowR[i00] * w00 + glowR[i10] * w10 + glowR[i01] * w01 + glowR[i11] * w11) | 0;
          outData[di + 1] = (glowG[i00] * w00 + glowG[i10] * w10 + glowG[i01] * w01 + glowG[i11] * w11) | 0;
          outData[di + 2] = (glowB[i00] * w00 + glowB[i10] * w10 + glowB[i01] * w01 + glowB[i11] * w11) | 0;
          outData[di + 3] = (glowA[i00] * w00 + glowA[i10] * w10 + glowA[i01] * w01 + glowA[i11] * w11) | 0;
        }
      }
      // 2) Composite crisp ASCII glyphs over the same strip with integer 0..256 masks
      const rowCellBase = r * cols;
      for (let c = 0; c < cols; c++) {
        const i = rowCellBase + c;
        const i3 = i * 3;
        const crF = color[i3] * BRIGHTNESS;
        const cgF = color[i3 + 1] * BRIGHTNESS;
        const cbF = color[i3 + 2] * BRIGHTNESS;
        const cr = crF > 255 ? 255 : crF < 0 ? 0 : crF | 0;
        const cg = cgF > 255 ? 255 : cgF < 0 ? 0 : cgF | 0;
        const cb = cbF > 255 ? 255 : cbF < 0 ? 0 : cbF | 0;
        const lt = cr * LUMA[0] + cg * LUMA[1] + cb * LUMA[2];
        if (lt < 7) continue;
        const rArr = rampIdx[kind[i]];
        const norm = (lt / 255.0) * CHAR_GAIN;
        const chIdx = rArr[((norm > 0.999 ? 0.999 : norm < 0 ? 0 : norm) * rArr.length) | 0];
        if (chIdx === blankIdx) continue;
        const mask = atlas[chIdx];
        const px0 = c * cellW;
        for (let dy = 0; dy < cellH; dy++) {
          const rowOff = (py0 + dy) * gridW + px0;
          const mOff = dy * cellW;
          for (let dx = 0; dx < cellW; dx++) {
            const m = mask[mOff + dx];
            if (m === 0) continue;
            const di = (rowOff + dx) * 4;
            const nr = (cr * m) >> 8;
            const ng = (cg * m) >> 8;
            const nb = (cb * m) >> 8;
            if (nr > outData[di]) outData[di] = nr;
            if (ng > outData[di + 1]) outData[di + 1] = ng;
            if (nb > outData[di + 2]) outData[di + 2] = nb;
            const mx = nr > ng ? (nr > nb ? nr : nb) : (ng > nb ? ng : nb);
            let na = ((mx * 346) >> 8) + (m > 118 ? 120 : 0);
            if (na > 255) na = 255;
            if (na > outData[di + 3]) outData[di + 3] = na;
          }
        }
      }
    }
    oCtx.putImageData(img, 0, 0);
    return outCv;
  }

  async function init() {
    const yieldToFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const canvas = document.getElementById("lilies-canvas");
    const ambientCanvas = document.createElement("canvas");
    ambientCanvas.id = "lilies-background";
    canvas.parentNode.insertBefore(ambientCanvas, canvas);
    const flowerTrails = [0, 1, 2, 3, 4, 5].map((index) => {
      const trail = document.createElement("canvas");
      trail.className = `flower-trail flower-trail--${index + 1}`;
      canvas.parentNode.insertBefore(trail, canvas);
      return { canvas: trail, ctx: trail.getContext("2d") };
    });
    const mbFlowerBlur = document.getElementById("mb-flower-blur");
    const mbMenuTitleBlur = document.getElementById("mb-menu-title-blur");
    const mbMenuLoversBlur = document.getElementById("mb-menu-lovers-blur");
    const mbMenuDarkBlur = document.getElementById("mb-menu-dark-blur");
    const mbMenuUpBlur = document.getElementById("mb-menu-up-blur");
    const mbPageBlur = document.getElementById("mb-page-blur");
    const moteCanvas = document.createElement("canvas");
    moteCanvas.id = "lilies-motes";
    canvas.parentNode.insertBefore(moteCanvas, canvas.nextSibling);
    const ctx = canvas.getContext("2d");
    const ambientCtx = ambientCanvas.getContext("2d", { alpha: false });
    const moteCtx = moteCanvas.getContext("2d");

    // deterministic seek harness (?t=N) from ascii-animation skill
    const seekParam = new URLSearchParams(window.location.search).get("t");
    // Capture early song-card clicks while the hidden bouquet finishes building in the background!
    let pendingSongClick = null;
    const earlySongMenu = document.querySelector(".song-menu");
    const earlyClickHandler = (event) => {
      const card = event.target.closest?.(".song-card[data-song]");
      if (card && !window.__ready) pendingSongClick = card.dataset.song;
    };
    if (seekParam === null && earlySongMenu) {
      earlySongMenu.addEventListener("click", earlyClickHandler, true);
    }
    // Load the two visible song cards IN PARALLEL with the instant ambient background (never block either one!).
    if (seekParam === null) {
      const assetsScript = document.createElement("script");
      assetsScript.src = "song-art-assets.js";
      assetsScript.async = true;
      assetsScript.onload = () => {
        const artScript = document.createElement("script");
        artScript.src = "song-art.js";
        artScript.async = true;
        document.body.appendChild(artScript);
      };
      document.body.appendChild(assetsScript);
    }
    if (seekParam !== null) {
      canvas.style.display = "block";
      canvas.style.opacity = "1";
    } else {
      canvas.style.display = "none";
      canvas.style.opacity = "0";
    }
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    let audioContext = null;
    let audioAnalyser = null;
    let audioFrequencyData = null;
    const audioSources = new WeakMap();
    const audioReactive = { level: 0, bass: 0, mids: 0, treble: 0 };
    const audioBandReadings = { bass: 0, mids: 0, treble: 0 };

    const fontStr = `700 ${CHAR_SIZE}px Consolas, "JetBrains Mono", "Courier New", Menlo, monospace`;
    ctx.font = fontStr;
    const cellW = Math.max(4, Math.round(ctx.measureText("0").width || 5));
    const cellH = Math.max(6, Math.round(CHAR_SIZE * LINE_HEIGHT));
    const cols = Math.floor(WIDTH / cellW);
    const rows = Math.floor(HEIGHT / cellH);
    const count = cols * rows;
    const unitX = cellW / WIDTH;
    const unitY = cellH / WIDTH;
    const cellArea = unitX * unitY * VIEW_WIDTH * VIEW_WIDTH;
    const gridW = cols * cellW;
    const gridH = rows * cellH;

    let viewW = window.innerWidth, viewH = window.innerHeight;
    const MAX_CANVAS_PIXELS = 8_000_000;
    let dpr = 1;
    let bgDpr = 1;
    let moteDpr = Math.min(dpr, 1.5);
    let drawSettledAmbient = null;
    function resizeViewport() {
      viewW = Math.max(1, Math.floor(window.innerWidth));
      viewH = Math.max(1, Math.floor(window.innerHeight));
      const pixelBudgetDpr = Math.sqrt(MAX_CANVAS_PIXELS / Math.max(1, viewW * viewH));
      dpr = Math.min(window.devicePixelRatio || 1, 2, pixelBudgetDpr);
      bgDpr = Math.min(1, dpr);
      moteDpr = Math.min(dpr, 1.25);
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ambientCanvas.width = Math.floor(viewW * bgDpr);
      ambientCanvas.height = Math.floor(viewH * bgDpr);
      moteCanvas.width = Math.floor(viewW * moteDpr);
      moteCanvas.height = Math.floor(viewH * moteDpr);
      canvas.style.width = viewW + "px";
      canvas.style.height = viewH + "px";
      ambientCanvas.style.width = viewW + "px";
      ambientCanvas.style.height = viewH + "px";
      moteCanvas.style.width = viewW + "px";
      moteCanvas.style.height = viewH + "px";
      const trailDpr = 0.5;
      for (const trail of flowerTrails) {
        trail.canvas.width = Math.max(1, Math.floor(viewW * trailDpr));
        trail.canvas.height = Math.max(1, Math.floor(viewH * trailDpr));
        trail.canvas.style.width = viewW + "px";
        trail.canvas.style.height = viewH + "px";
      }
      if (drawSettledAmbient) drawSettledAmbient();
    }
    resizeViewport();
    let resizeRaf = 0;
    window.addEventListener("resize", () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        resizeViewport();
      });
    }, { passive: true });

    const rng = createRNG(SEED);
    const detail = clamp(Math.sqrt(DETAIL_CELL / cellArea), 0.45, 1.5);

    // Pre-bake tiny glowing sprites + fullscreen aura + motes FIRST (< 2ms!) so the live background shows on Frame 1!
    function makeGlowSprite(size, warm, isStar) {
      const cv = document.createElement("canvas");
      cv.width = size; cv.height = size;
      const g = cv.getContext("2d");
      const h = size * 0.5;
      const gr = g.createRadialGradient(h, h, 0, h, h, h);
      gr.addColorStop(0, "rgba(255, 248, 255, 1)");
      gr.addColorStop(0.32, warm ? "rgba(255, 200, 165, 0.55)" : "rgba(255, 115, 185, 0.58)");
      gr.addColorStop(1, "rgba(255, 105, 170, 0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, size, size);
      if (isStar) {
        g.strokeStyle = "rgba(255, 250, 255, 0.96)";
        g.lineWidth = Math.max(1.5, size * 0.04);
        g.beginPath();
        g.moveTo(h - h * 0.68, h); g.lineTo(h + h * 0.68, h);
        g.moveTo(h, h - h * 0.68); g.lineTo(h, h + h * 0.68);
        g.stroke();
      }
      return cv;
    }
    const sprDotPink = makeGlowSprite(64, false, false);
    const sprDotWarm = makeGlowSprite(64, true, false);
    const sprStarPink = makeGlowSprite(64, false, true);
    const sprStarWarm = makeGlowSprite(64, true, true);

    const auraSprite = document.createElement("canvas");
    auraSprite.width = 256; auraSprite.height = 256;
    {
      const agCtx = auraSprite.getContext("2d");
      const ag = agCtx.createRadialGradient(128, 128, 6, 128, 128, 128);
      ag.addColorStop(0, "rgba(255, 110, 178, 1.0)");
      ag.addColorStop(0.45, "rgba(180, 50, 120, 0.42)");
      ag.addColorStop(0.8, "rgba(90, 24, 62, 0.14)");
      ag.addColorStop(1, "rgba(0, 0, 0, 0)");
      agCtx.fillStyle = ag;
      agCtx.fillRect(0, 0, 256, 256);
    }

    // Deterministic rising starlight sparkles & glowing pollen motes (live immediately on Frame 1!)
    const pRng = createRNG(SEED + 99);
    const motes = [];
    for (let i = 0; i < 165; i++) {
      const r = pRng.uniform(1.8, 5.2);
      const star = pRng.random() < 0.30;
      const warm = pRng.random() < 0.35;
      const nx0 = pRng.uniform(0.01, 0.99);
      motes.push({
        nx0,
        nxHome: nx0,
        ny0: pRng.uniform(0.0, 1.0),
        vy: pRng.uniform(0.016, 0.046),
        vx: pRng.uniform(-0.008, 0.008),
        r,
        ph: pRng.uniform(0, TAU),
        spd: pRng.uniform(1.0, 2.6),
        star,
        warm,
        depth: 0.42 + ((r - 1.8) / 3.4) * 1.28,
        spr: star ? (warm ? sprStarWarm : sprStarPink) : (warm ? sprDotWarm : sprDotPink),
        baseD: r * (star ? 5.6 : 4.4),
        streakMul: star ? 165 : 115,
        alphaMul: star ? 0.92 : 0.56,
      });
    }

    // Render live pulsing aura + stars immediately while smoke & hidden lilies build in background slices!
    const earlyOriginMs = performance.now();
    let earlyLastMs = 0;
    let earlySmokeBG = null;
    let earlySmokeReadyMs = null;
    let earlyLoopActive = seekParam === null;
    function drawEarlyAmbient(now) {
      if (!earlyLoopActive) return;
      requestAnimationFrame(drawEarlyAmbient);
      if (document.hidden) return;
      // Keep early ambient at 30fps while loading so song-art and smoke build finish fast with zero contention.
      if (now - earlyLastMs < 33) return;
      earlyLastMs = now;
      const t = (now - earlyOriginMs) * 0.001 * 0.8;
      const curtainActive = Boolean(document.getElementById("intro-curtain"));
      const smokeIn = curtainActive ? 1.0 : easeOutExp(clamp(t / 1.0, 0, 1));
      const glowPulse = 0.90 + 0.12 * Math.sin(t * 1.05);
      const smokeReadyFade = earlySmokeBG && earlySmokeReadyMs !== null
        ? (curtainActive ? 1.0 : easeOutExp(clamp((now - earlySmokeReadyMs) / 520, 0, 1)))
        : 0;

      ambientCtx.setTransform(bgDpr, 0, 0, bgDpr, 0, 0);
      ambientCtx.fillStyle = `rgb(${BACKGROUND[0]},${BACKGROUND[1]},${BACKGROUND[2]})`;
      ambientCtx.fillRect(0, 0, viewW, viewH);

      if (earlySmokeBG && smokeReadyFade > 0.005) {
        const coverScale = Math.max(viewW / WIDTH, viewH / HEIGHT) * 1.18;
        const cw = WIDTH * coverScale;
        const ch = HEIGHT * coverScale;
        ambientCtx.save();
        ambientCtx.globalCompositeOperation = "screen";
        ambientCtx.globalAlpha = smokeReadyFade * 0.24 * glowPulse;
        ambientCtx.drawImage(earlySmokeBG, (viewW - cw) * 0.5 + Math.sin(t * 0.22) * 42, (viewH - ch) * 0.48 + Math.cos(t * 0.17) * 32, cw, ch);
        ambientCtx.globalAlpha = smokeReadyFade * 0.18 * (0.85 + 0.15 * Math.cos(t * 0.48));
        ambientCtx.translate(viewW * 0.5 + Math.cos(t * 0.19) * 48, viewH * 0.5);
        ambientCtx.scale(-1.08, 1.08);
        ambientCtx.drawImage(earlySmokeBG, -cw * 0.5, -ch * 0.48 + Math.sin(t * 0.27) * 30, cw, ch);
        ambientCtx.restore();

        const fit = Math.min(viewW / WIDTH, viewH / HEIGHT);
        const offsetX = (viewW - WIDTH * fit) * 0.5;
        const offsetY = (viewH - HEIGHT * fit) * 0.5;
        ambientCtx.save();
        ambientCtx.translate(offsetX, offsetY);
        ambientCtx.scale(fit, fit);
        ambientCtx.globalCompositeOperation = "screen";
        ambientCtx.globalAlpha = smokeReadyFade * (0.64 + 0.14 * Math.sin(t * 0.58));
        ambientCtx.drawImage(earlySmokeBG, Math.sin(t * 0.34) * 22, Math.sin(t * 0.26) * 34, WIDTH, HEIGHT);
        ambientCtx.restore();
      }

      ambientCtx.save();
      ambientCtx.globalCompositeOperation = "screen";
      ambientCtx.globalAlpha = 0.22 * smokeIn * glowPulse;
      const auraD = (Math.max(viewW, viewH) * 0.56 + 40 * Math.sin(t * 0.85)) * 2;
      ambientCtx.drawImage(auraSprite, viewW * 0.50 - auraD * 0.5, viewH * 0.48 - auraD * 0.5, auraD, auraD);
      ambientCtx.restore();

      moteCtx.setTransform(moteDpr, 0, 0, moteDpr, 0, 0);
      moteCtx.clearRect(0, 0, viewW, viewH);
      moteCtx.save();
      moteCtx.globalCompositeOperation = "screen";
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const nyRaw = m.ny0 - t * m.vy;
        const ny = (((nyRaw % 1.08) + 1.08) % 1.08) - 0.04;
        const nxBase = m.nx0 + t * m.vx + Math.sin(t * m.spd * 0.65 + m.ph) * 0.022;
        const nx = (((nxBase % 1.12) + 1.12) % 1.12) - 0.06;
        const edgeFade = smoothstep(-0.02, 0.10, ny) * smoothstep(1.02, 0.90, ny);
        if (edgeFade <= 0.01) continue;
        const twRaw = 0.5 + 0.5 * Math.sin(t * m.spd * 1.9 + m.ph);
        const tw = 0.25 + 0.75 * twRaw * twRaw;
        const a = clamp(tw * m.alphaMul * edgeFade * smokeIn, 0, 1);
        if (a <= 0.02) continue;
        const mx = nx * viewW, my = ny * viewH;
        const d = m.star ? m.baseD * (0.75 + 0.45 * tw) : m.baseD;
        moteCtx.globalAlpha = a;
        moteCtx.drawImage(m.spr, mx - d * 0.5, my - d * 0.5, d, d);
      }
      moteCtx.restore();
    }
    if (earlyLoopActive) requestAnimationFrame(drawEarlyAmbient);

    const lilies = [];
    for (const spec of LILIES) {
      lilies.push(buildLily(spec, rng, detail));
      await yieldToFrame();
    }
    const bud = buildBud(rng, detail, BUD_BASE, BUD_AXIS, BUD_LENGTH, BUD_RADIUS, BUD_NOD);
    await yieldToFrame();
    const pivot = world(...FIBER_ROOT);

    function cellOf(px, py) {
      const col = Math.floor((0.5 + px / VIEW_WIDTH) / unitX);
      const row = Math.floor((HALF - py / VIEW_WIDTH) / unitY);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return -1;
      return row * cols + col;
    }
    function worldToPx(wx, wy) { return [(0.5 + wx / VIEW_WIDTH) * WIDTH, (HALF - wy / VIEW_WIDTH) * WIDTH]; }

    // Pre-rendered exact ASCII glyph atlas as integer Uint16Array masks [0..256] (zero float math in hot blit!)
    const chars = Array.from(new Set(" " + RAMPS.join(""))).sort();
    const blankIdx = chars.indexOf(" ");
    const atlas = [];
    for (let ci = 0; ci < chars.length; ci++) {
      const ch = chars[ci];
      const cv = document.createElement("canvas");
      cv.width = cellW; cv.height = cellH;
      const g = cv.getContext("2d", { willReadFrequently: true });
      g.fillStyle = "#000"; g.fillRect(0, 0, cellW, cellH);
      g.font = fontStr; g.fillStyle = "#fff";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(ch, cellW * 0.5, cellH * 0.53);
      const id = g.getImageData(0, 0, cellW, cellH).data;
      const mask = new Uint16Array(cellW * cellH);
      const fill = ch === " " ? 0.0 : CELL_FILL;
      for (let p = 0; p < cellW * cellH; p++) mask[p] = Math.round((fill + (1.0 - fill) * (id[p * 4] / 255.0)) * 256);
      atlas.push(mask);
      if (seekParam === null && ci > 0 && (ci & 3) === 0) await yieldToFrame();
    }
    const rampIdx = RAMPS.map((ramp) => Array.from(ramp, (ch) => chars.indexOf(ch)));



    // Helper: render ONLY a tight bounding-box canvas around a layer (15x faster load, 15x less RAM, identical pixel quality!)
    async function renderTightLayer(colsAll, rowsAll, offsetCols, lightAll, grpAll, opaqueList, yieldFn) {
      let minC = colsAll, maxC = -1, minR = rowsAll, maxR = -1;
      for (let r = 0; r < rowsAll; r++) {
        const rowOff = r * colsAll;
        for (let c = 0; c < colsAll; c++) {
          const i = (rowOff + c) * 3;
          if (lightAll[i] > 0.25 || lightAll[i + 1] > 0.25 || lightAll[i + 2] > 0.25) {
            if (c < minC) minC = c;
            if (c > maxC) maxC = c;
            if (r < minR) minR = r;
            if (r > maxR) maxR = r;
          }
        }
      }
      if (opaqueList) {
        for (const m of opaqueList) {
          for (const ci of m.keys()) {
            const c = ci % colsAll, r = (ci / colsAll) | 0;
            if (c < minC) minC = c;
            if (c > maxC) maxC = c;
            if (r < minR) minR = r;
            if (r > maxR) maxR = r;
          }
        }
      }
      if (maxC < minC || maxR < minR) {
        const empty = document.createElement("canvas");
        empty.width = 1; empty.height = 1;
        return { canvas: empty, offX: 0, offY: 0 };
      }
      // Include generous glow padding so multi-radius blur never clips at layer edge
      const pad = 28;
      const x0 = Math.max(0, minC - pad);
      const y0 = Math.max(0, minR - pad);
      const x1 = Math.min(colsAll - 1, maxC + pad);
      const y1 = Math.min(rowsAll - 1, maxR + pad);
      const subCols = x1 - x0 + 1;
      const subRows = y1 - y0 + 1;
      const subCount = subCols * subRows;

      const sLight = new Float32Array(subCount * 3);
      const sGrp = new Float32Array(4 * subCount);
      const allCount = colsAll * rowsAll;
      for (let r = 0; r < subRows; r++) {
        const srcRow = (y0 + r) * colsAll + x0;
        const dstRow = r * subCols;
        for (let c = 0; c < subCols; c++) {
          const si = (srcRow + c) * 3;
          const di = (dstRow + c) * 3;
          sLight[di] = lightAll[si];
          sLight[di + 1] = lightAll[si + 1];
          sLight[di + 2] = lightAll[si + 2];
          for (let g = 0; g < 4; g++) {
            sGrp[g * subCount + dstRow + c] = grpAll[g * allCount + srcRow + c];
          }
        }
      }

      let subOpaque = null;
      if (opaqueList) {
        subOpaque = opaqueList.map((m) => {
          const nm = new Map();
          for (const [ci, val] of m.entries()) {
            const c = ci % colsAll, r = (ci / colsAll) | 0;
            if (c >= x0 && c <= x1 && r >= y0 && r <= y1) {
              nm.set((r - y0) * subCols + (c - x0), val);
            }
          }
          return nm;
        });
      }

      const subW = subCols * cellW;
      const subH = subRows * cellH;
      const cv = await renderLayerCanvas({
        cols: subCols, rows: subRows, cellW, cellH,
        gridW: subW, gridH: subH, outW: subW, outH: subH,
        atlas, rampIdx, blankIdx, lightIn: sLight, grpLuma: sGrp, opaqueList: subOpaque,
      }, yieldFn);
      return { canvas: cv, offX: (x0 - offsetCols) * cellW, offY: y0 * cellH };
    }

    await yieldToFrame();
    // Aura & feathered neon smoke layer
    const auraRaw = new Float32Array(count);
    for (const lily of lilies) {
      for (const pet of lily.petals) {
        for (let i = 0; i < pet.count; i++) {
          const p = vecMat([pet.localPos[i * 3], pet.localPos[i * 3 + 1], pet.localPos[i * 3 + 2]], lily.frame);
          const ci = cellOf(p[0] + lily.center[0], p[1] + lily.center[1]);
          if (ci >= 0) auraRaw[ci] += pet.area[i];
        }
      }
    }
    for (let i = 0; i < bud.count; i++) {
      const ci = cellOf(bud.pos[i * 3] + bud.base[0], bud.pos[i * 3 + 1] + bud.base[1]);
      if (ci >= 0) auraRaw[ci] += bud.area[i];
    }
    const auraBlur = softGlow1(auraRaw, cols, rows, Math.max(2, Math.round(SMOKE_REACH / unitX)));
    if (seekParam === null) await yieldToFrame();
    const p995 = Math.max(1e-9, percentile(auraBlur, 99.5));
    if (seekParam === null) await yieldToFrame();
    const aura = new Float32Array(count);
    for (let i = 0; i < count; i++) aura[i] = Math.sqrt(clamp(auraBlur[i] / p995, 0, 1));

    const frameYield = seekParam !== null ? null : yieldToFrame;
    const smokeLight = await buildSmoke(cols, rows, unitX, unitY, aura, frameYield);
    await yieldToFrame();
    const smokeGrp = new Float32Array(4 * count);
    for (let i = 0; i < count; i++) smokeGrp[SMOKE_M * count + i] = smokeLight[i * 3] * LUMA[0] + smokeLight[i * 3 + 1] * LUMA[1] + smokeLight[i * 3 + 2] * LUMA[2];
    const smokeLayer = await renderLayerCanvas({ cols, rows, cellW, cellH, gridW, gridH, atlas, rampIdx, blankIdx, lightIn: smokeLight, grpLuma: smokeGrp, opaqueList: null }, frameYield);
    await yieldToFrame();
    {
      const sfCtx = smokeLayer.getContext("2d");
      sfCtx.save();
      sfCtx.globalCompositeOperation = "destination-in";
      const sfGrad = sfCtx.createLinearGradient(0, 0, WIDTH, 0);
      sfGrad.addColorStop(0.0, "rgba(0,0,0,0)");
      sfGrad.addColorStop(0.18, "rgba(0,0,0,1)");
      sfGrad.addColorStop(0.82, "rgba(0,0,0,1)");
      sfGrad.addColorStop(1.0, "rgba(0,0,0,0)");
      sfCtx.fillStyle = sfGrad;
      sfCtx.fillRect(0, 0, WIDTH, HEIGHT);
      // Soft vertical top/bottom fade too so wrapping/drifting smoke never shows a hard horizontal edge!
      const sfV = sfCtx.createLinearGradient(0, 0, 0, HEIGHT);
      sfV.addColorStop(0.0, "rgba(0,0,0,0)");
      sfV.addColorStop(0.10, "rgba(0,0,0,1)");
      sfV.addColorStop(0.90, "rgba(0,0,0,1)");
      sfV.addColorStop(1.0, "rgba(0,0,0,0)");
      sfCtx.fillStyle = sfV;
      sfCtx.fillRect(0, 0, WIDTH, HEIGHT);
      sfCtx.restore();
    }

    // Half-res cached atmospheric smoke canvas (4x faster full-bleed GPU fill-rate, zero blur quality loss!)
    const smokeBG = document.createElement("canvas");
    smokeBG.width = WIDTH >> 1;
    smokeBG.height = HEIGHT >> 1;
    smokeBG.getContext("2d").drawImage(smokeLayer, 0, 0, smokeBG.width, smokeBG.height);
    // Light up the live neon smoke background IMMEDIATELY (without waiting for greenery, cups, or flower layers!).
    earlySmokeBG = smokeBG;
    earlySmokeReadyMs = performance.now();
    window.__SMOKE_READY__ = true;

    // Build greenery & closed pre-bloom bud cups AFTER smoke is live (preserves exact RNG seed order!).
    const green = buildGreenery(rng, detail);
    if (seekParam === null) await yieldToFrame();
    const lilyCups = [];
    for (let idx = 0; idx < LILIES.length; idx++) {
      const spec = LILIES[idx];
      const [x, y, z, ax, sz, , nodDeg] = spec;
      const stemTopY = STEMS[idx][0][0][1];
      lilyCups.push(buildBud(createRNG(SEED + 31 + idx), detail * 0.85, [x, stemTopY, z], ax, sz * 1.04, sz * 0.24, nodDeg));
      if (seekParam === null) await yieldToFrame();
    }

    // Mathematically exact Gaussian-tapered optical motion-blur streak sprites!
    // Head sits near right edge (x = 112) so rotating to atan2(vy, vx) trails smoothly behind ANY velocity vector.
    function makeStreakSprite(warm) {
      const w = 128, h = 32;
      const headX = 112, cy = h * 0.5;
      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const g = cv.getContext("2d");
      const img = g.createImageData(w, h);
      const data = img.data;
      const gr = warm ? 255 : 255;
      const gg = warm ? 204 : 118;
      const gb = warm ? 168 : 186;
      for (let y = 0; y < h; y++) {
        const dy = y - cy + 0.5;
        for (let x = 0; x < w; x++) {
          let longA, tailT = 0;
          if (x <= headX) {
            const u = (headX - x) / headX;
            tailT = u;
            longA = Math.pow(1 - u, 2.05) * smoothstep(1.0, 0.90, u);
          } else {
            const uCap = (x - headX) / (w - headX);
            longA = Math.exp(-uCap * uCap * 6.5);
          }
          if (longA <= 0.002) continue;
          const sigmaCore = Math.max(0.85, 1.85 - 0.95 * tailT);
          const sigmaGlow = Math.max(2.6, 6.2 - 3.2 * tailT);
          const core = Math.exp(-(dy * dy) / (2 * sigmaCore * sigmaCore));
          const glow = Math.exp(-(dy * dy) / (2 * sigmaGlow * sigmaGlow));
          const intensity = clamp(longA * (core * 0.92 + glow * 0.42), 0, 1);
          const coreMix = clamp(core * (1 - 0.45 * tailT), 0, 1);
          const idx = (y * w + x) * 4;
          data[idx] = Math.round(gr + (255 - gr) * coreMix);
          data[idx + 1] = Math.round(gg + (248 - gg) * coreMix);
          data[idx + 2] = Math.round(gb + (255 - gb) * coreMix);
          data[idx + 3] = Math.round(intensity * 255);
        }
      }
      g.putImageData(img, 0, 0);
      return cv;
    }
    const sprStreakPink = makeStreakSprite(false);
    const sprStreakWarm = makeStreakSprite(true);

    const turn = matMul(rotation([0, 0, 1], ROLL * DEG), rotation([0, 1, 0], SWAY * DEG));
    const turnT = matT(turn);

    // Greenery layer (stems + leaves + 120 glowing silky fibers)
    const greenLight = new Float32Array(count * 3);
    const greenGrp = new Float32Array(4 * count);
    for (let i = 0; i < green.count; i++) {
      const p = vecMat([green.pos[i * 3] - pivot[0], green.pos[i * 3 + 1] - pivot[1], green.pos[i * 3 + 2] - pivot[2]], turnT);
      const ci = cellOf(p[0] + pivot[0], p[1] + pivot[1]);
      if (ci < 0) continue;
      const w = green.area[i] / cellArea;
      const pr = green.color[i * 3] * w, pg = green.color[i * 3 + 1] * w, pb = green.color[i * 3 + 2] * w;
      greenLight[ci * 3] += pr; greenLight[ci * 3 + 1] += pg; greenLight[ci * 3 + 2] += pb;
      greenGrp[GREEN_M * count + ci] += pr * LUMA[0] + pg * LUMA[1] + pb * LUMA[2];
    }
    const greenLayer = await renderLayerCanvas({ cols, rows, cellW, cellH, gridW, gridH, atlas, rampIdx, blankIdx, lightIn: greenLight, grpLuma: greenGrp, opaqueList: null }, frameYield);
    await yieldToFrame();

    // Lower-right twisted bud layer
    const budLight = new Float32Array(count * 3);
    const budGrp = new Float32Array(4 * count);
    const budMat = matMul(matT(bud.nod), turnT);
    const budOrig0 = vecMat([bud.base[0] - pivot[0], bud.base[1] - pivot[1], bud.base[2] - pivot[2]], turnT);
    const budOrig = [budOrig0[0] + pivot[0], budOrig0[1] + pivot[1], budOrig0[2] + pivot[2]];
    for (let i = 0; i < bud.count; i++) {
      const p = vecMat([bud.pos[i * 3], bud.pos[i * 3 + 1], bud.pos[i * 3 + 2]], budMat);
      const ci = cellOf(p[0] + budOrig[0], p[1] + budOrig[1]);
      if (ci < 0) continue;
      const w = (bud.area[i] / cellArea) * BUD_GLOW;
      const pr = bud.color[i * 3] * w, pg = bud.color[i * 3 + 1] * w, pb = bud.color[i * 3 + 2] * w;
      budLight[ci * 3] += pr; budLight[ci * 3 + 1] += pg; budLight[ci * 3 + 2] += pb;
      budGrp[PETAL_M * count + ci] += pr * LUMA[0] + pg * LUMA[1] + pb * LUMA[2];
    }
    const budLayer = await renderLayerCanvas({ cols, rows, cellW, cellH, gridW, gridH, atlas, rampIdx, blankIdx, lightIn: budLight, grpLuma: budGrp, opaqueList: null }, frameYield);
    await yieldToFrame();

    // Build per-lily: closed pre-bloom bud cup + 6 INDIVIDUAL petal layers + stamen/anther layer!
    // Padded left margin on lily 1 keeps every left petal tip 100% unclipped!
    const lilyRigs = [];
    for (let li = 0; li < lilies.length; li++) {
      const lily = lilies[li];
      const padCols = li === 1 ? Math.ceil(220 / cellW) : 0;
      const lCols = cols + padCols;
      const lCount = lCols * rows;
      const lGridW = lCols * cellW;
      const matrix = matMul(matMul(lily.frame, matT(lily.nod)), turnT);
      const orig0 = vecMat([lily.center[0] - pivot[0], lily.center[1] - pivot[1], lily.center[2] - pivot[2]], turnT);
      const orig = [orig0[0] + pivot[0], orig0[1] + pivot[1], orig0[2] + pivot[2]];
      const worldTip = worldToPx(orig[0], orig[1]);
      const srcAnchor = [worldTip[0] + padCols * cellW, worldTip[1]];

      const lilyCellOf = (px, py) => {
        const col = Math.floor((0.5 + px / VIEW_WIDTH) / unitX) + padCols;
        const row = Math.floor((HALF - py / VIEW_WIDTH) / unitY);
        if (col < 0 || col >= lCols || row < 0 || row >= rows) return -1;
        return row * lCols + col;
      };

      // Central flower axis in screen space (petals fold inward toward this axis at p=0!)
      const axVec = vecMat(lily.axis, turnT);
      const axisAngle = Math.atan2(-axVec[1], axVec[0]);

      // 1) Closed pre-bloom lily bud cup
      const cup = lilyCups[li];
      const cLight = new Float32Array(lCount * 3);
      const cGrp = new Float32Array(4 * lCount);
      const cMat = matMul(matT(cup.nod), turnT);
      for (let i = 0; i < cup.count; i++) {
        const p = vecMat([cup.pos[i * 3], cup.pos[i * 3 + 1], cup.pos[i * 3 + 2]], cMat);
        const ci = lilyCellOf(p[0] + orig[0], p[1] + orig[1]);
        if (ci < 0) continue;
        const w = (cup.area[i] / cellArea) * 1.15;
        const pr = cup.color[i * 3] * w, pg = cup.color[i * 3 + 1] * w, pb = cup.color[i * 3 + 2] * w;
        cLight[ci * 3] += pr; cLight[ci * 3 + 1] += pg; cLight[ci * 3 + 2] += pb;
        cGrp[PETAL_M * lCount + ci] += pr * LUMA[0] + pg * LUMA[1] + pb * LUMA[2];
      }
      const cupBuilt = await renderTightLayer(lCols, rows, padCols, cLight, cGrp, null, frameYield);

      // 2) 6 Individual petals/sepals (outer sepals unfold first!)
      const petalLayers = [];
      for (const pet of lily.petals) {
        const pLight = new Float32Array(lCount * 3);
        const pGrp = new Float32Array(4 * lCount);
        for (let i = 0; i < pet.count; i++) {
          const p = vecMat([pet.localPos[i * 3], pet.localPos[i * 3 + 1], pet.localPos[i * 3 + 2]], matrix);
          const ci = lilyCellOf(p[0] + orig[0], p[1] + orig[1]);
          if (ci < 0) continue;
          const w = (pet.area[i] / cellArea) * lily.shine;
          const pr = pet.color[i * 3] * w, pg = pet.color[i * 3 + 1] * w, pb = pet.color[i * 3 + 2] * w;
          pLight[ci * 3] += pr; pLight[ci * 3 + 1] += pg; pLight[ci * 3 + 2] += pb;
          pGrp[PETAL_M * lCount + ci] += pr * LUMA[0] + pg * LUMA[1] + pb * LUMA[2];
        }
        const tipW = vecMat(pet.tipLocal, matrix);
        const tipAngle = Math.atan2(-tipW[1], tipW[0]);
        const delta = Math.atan2(Math.sin(tipAngle - axisAngle), Math.cos(tipAngle - axisAngle));
        const orderSlot = pet.isSepal ? (pet.k - 1) / 2 : pet.k / 2;
        const petalDelay = (pet.isSepal ? 0.0 : 0.24) + orderSlot * 0.13;
        const foldSign = delta >= 0 ? -1 : 1;
        const maxFoldRad = clamp(Math.abs(delta) * 0.62, 0.24, 0.88) * foldSign;
        const built = await renderTightLayer(lCols, rows, padCols, pLight, pGrp, null, frameYield);
        if (frameYield) await frameYield();

        petalLayers.push({
          canvas: built.canvas,
          anchorX: worldTip[0] - built.offX,
          anchorY: worldTip[1] - built.offY,
          tipAngle,
          maxFoldRad,
          delay: petalDelay,
          isSepal: pet.isSepal,
        });
      }

      // 3) Dedicated stamen / pistil / anther core (emerges after petals part — overlapping action!)
      const sLight = new Float32Array(lCount * 3);
      const sGrp = new Float32Array(4 * lCount);
      const sScale = STAMEN_SCALE * lily.size;
      const lineCount = lily.lineColor.length / 3;
      for (let i = 0; i < lineCount; i++) {
        const p = vecMat([lily.linePos[i * 3] * sScale, lily.linePos[i * 3 + 1] * sScale, lily.linePos[i * 3 + 2] * sScale], matrix);
        const ci = lilyCellOf(p[0] + orig[0], p[1] + orig[1]);
        if (ci < 0) continue;
        const w = lily.glow / cellArea;
        const pr = lily.lineColor[i * 3] * w, pg = lily.lineColor[i * 3 + 1] * w, pb = lily.lineColor[i * 3 + 2] * w;
        sLight[ci * 3] += pr; sLight[ci * 3 + 1] += pg; sLight[ci * 3 + 2] += pb;
        sGrp[FILAMENT_M * lCount + ci] += pr * LUMA[0] + pg * LUMA[1] + pb * LUMA[2];
      }
      const cellMap = new Map();
      const [darkC, brightC] = lily.antherCols;
      for (let i = 0; i < lily.antherKind.length; i++) {
        const p = vecMat([lily.antherPos[i * 3] * sScale, lily.antherPos[i * 3 + 1] * sScale, lily.antherPos[i * 3 + 2] * sScale], matrix);
        const ci = lilyCellOf(p[0] + orig[0], p[1] + orig[1]);
        if (ci < 0) continue;
        const z = p[2] + orig[2];
        const n = vecMat([lily.antherNrm[i * 3], lily.antherNrm[i * 3 + 1], lily.antherNrm[i * 3 + 2]], matrix);
        const shade = 0.25 + 0.75 * clamp(n[0] * LIGHT_DIR[0] + n[1] * LIGHT_DIR[1] + n[2] * LIGHT_DIR[2], 0, 1);
        const pk = lily.antherKind[i];
        let col;
        if (pk === STIGMA_M) col = [STIGMA_COLOR[0] * (0.55 + 0.45 * shade), STIGMA_COLOR[1] * (0.55 + 0.45 * shade), STIGMA_COLOR[2] * (0.55 + 0.45 * shade)];
        else if (pk === FILAMENT_M) col = FILAMENT_COLOR;
        else if (pk === PISTIL_M) col = PISTIL_COLOR;
        else col = [darkC[0] + (brightC[0] - darkC[0]) * shade, darkC[1] + (brightC[1] - darkC[1]) * shade, darkC[2] + (brightC[2] - darkC[2]) * shade];
        const prev = cellMap.get(ci);
        if (!prev) cellMap.set(ci, { z, col, pk, cnt: 1 });
        else { prev.cnt++; if (z >= prev.z) { prev.z = z; prev.col = col; prev.pk = pk; } }
      }
      const stamenBuilt = await renderTightLayer(lCols, rows, padCols, sLight, sGrp, [cellMap], frameYield);

      lilyRigs.push({
        worldTip,
        cupCanvas: cupBuilt.canvas,
        cupAnchor: [worldTip[0] - cupBuilt.offX, worldTip[1] - cupBuilt.offY],
        petalLayers,
        stamenCanvas: stamenBuilt.canvas,
        stamenAnchor: [worldTip[0] - stamenBuilt.offX, worldTip[1] - stamenBuilt.offY],
        axisAngle,
      });
      await yieldToFrame();
    }

    const rootPx = worldToPx(pivot[0], pivot[1]);
    const budAnchor = worldToPx(budOrig[0], budOrig[1]);
    const rigSchedules = [
      { li: 1, bloomStart: 1.88, breathPh: 1.4, depthMul: -0.46 },
      { li: 0, bloomStart: 2.28, breathPh: 0.2, depthMul: 0.0 },
    ];
    const stemTipScratch = new Float64Array(2);
    function getStemTip(base, gGrow, stemSway) {
      const sx = rootPx[0] + (base[0] - rootPx[0]) * (0.95 + 0.05 * gGrow);
      const sy = rootPx[1] + (base[1] - rootPx[1]) * Math.max(0.01, gGrow);
      const c = Math.cos(stemSway), s = Math.sin(stemSway);
      const dx = sx - rootPx[0], dy = sy - rootPx[1];
      stemTipScratch[0] = rootPx[0] + dx * c - dy * s;
      stemTipScratch[1] = rootPx[1] + dx * s + dy * c;
      return stemTipScratch;
    }

    function drawLayerAnchored(cv, ax, ay, tx, ty, rot, scX, scY, alpha) {
      if (alpha <= 0.005 || scX <= 0.01 || scY <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.translate(tx, ty);
      ctx.rotate(rot);
      ctx.scale(scX, scY);
      ctx.drawImage(cv, -ax, -ay);
      ctx.restore();
    }

    // Draw a single petal unfolding DIRECTIONALLY from its hinge along its own tipAngle axis!
    function drawUnfurlingPetal(pet, ax, ay, tx, ty, headRot, bloomT, breathScale) {
      const pRaw = clamp((bloomT - pet.delay) / 1.15, 0, 1);
      if (pRaw <= 0.004) return;
      const p = easePetalBloom(pRaw);
      const alpha = easeOutExp(clamp(pRaw / 0.35, 0, 1));
      const foldAng = pet.maxFoldRad * (1 - p);
      // Elongate along petal's own radial axis & widen gracefully as it opens!
      const lenScale = (0.28 + 0.72 * p) * breathScale;
      const widScale = (0.38 + 0.62 * easeOutExp(pRaw)) * breathScale;
      // Soft glowing bloom flash as the petal sweeps open to the light!
      const flash = Math.sin(clamp(pRaw, 0, 1) * Math.PI) * 0.30;

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(headRot + foldAng);
      ctx.rotate(pet.tipAngle);
      ctx.scale(lenScale, widScale);
      ctx.rotate(-pet.tipAngle);
      ctx.globalAlpha = clamp(alpha + flash * 0.3, 0, 1);
      ctx.drawImage(pet.canvas, -ax, -ay);
      if (flash > 0.05) {
        ctx.globalAlpha = flash * 0.42;
        ctx.drawImage(pet.canvas, -ax, -ay);
      }
      ctx.restore();
    }

    function drawStar(x, y, size, alpha, warm) {
      ctx.save();
      ctx.translate(x, y);
      const glowR = size * 3.0;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, glowR);
      g.addColorStop(0, `rgba(255, 250, 255, ${alpha})`);
      g.addColorStop(0.35, warm ? `rgba(255, 200, 170, ${alpha * 0.55})` : `rgba(255, 115, 185, ${alpha * 0.6})`);
      g.addColorStop(1, "rgba(255, 105, 170, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(-glowR, -glowR, glowR * 2, glowR * 2);
      ctx.strokeStyle = `rgba(255, 248, 255, ${alpha * 0.95})`;
      ctx.lineWidth = Math.max(1.0, size * 0.24);
      ctx.beginPath();
      ctx.moveTo(-size * 1.9, 0); ctx.lineTo(size * 1.9, 0);
      ctx.moveTo(0, -size * 1.9); ctx.lineTo(0, size * 1.9);
      ctx.stroke();
      ctx.restore();
    }

    // Pure time-parameterized renderer (100% smooth continuous motion, zero snaps/skips!)
    function renderAt(t, drawBouquet = true, transState = null) {
      // Three-layer choreographed timeline (~4.45s full bloom):
      // 0.0 -> 2.12s : Stems, leaves & fibers grow upward WITH small pink buds riding each stem tip!
      // 1.88 -> 3.75s: Lower-left lily swells & opens petal-by-petal (outer sepals first, then petals, then stamens!)
      // 2.28 -> 4.45s: Upper-center hero lily opens petal-by-petal (staggered 1/3 Rule!)
      // 4.45s+       : Continuous seamless smoke drift, aura pulse, breeze sway & rising starlight
      const smokeIn = transState && transState.smokeIn !== undefined
        ? transState.smokeIn
        : easeOutExp(clamp(t / 1.0, 0, 1));
      const gGrow = easeOutExp(clamp(t / 2.12, 0, 1));
      const budAppear = easeOutExp(clamp(t / 0.35, 0, 1));
      const budGrow = 0.28 + 0.72 * easeBudSwell(clamp(t / 2.25, 0, 1));

      const swayAmt = smoothstep(0.6, 3.8, t);
      const stemSway = (Math.sin(t * 0.78) * 0.034 + Math.sin(t * 1.34 + 0.7) * 0.011) * (0.25 + 0.75 * swayAmt);
      const sound = updateAudioReactive();
      const glowPulse = 0.90 + 0.12 * Math.sin(t * 1.05) + sound.level * 0.24;

      // Keep optical motion blur strictly tied to real camera/element velocity!
      // Audio bass/treble drives subtle twinkle energy instead of stretching stationary stars into pills.
      const tVelX = transState ? (transState.velX !== undefined ? transState.velX : (transState.vel || 0)) : 0;
      const tVelY = transState ? (transState.velY || 0) : 0;
      const tVelMag = Math.hypot(tVelX, tVelY);
      const tStarGrow = (transState && typeof transState.starGrow === "number")
        ? transState.starGrow
        : (tVelMag > 0.015 ? 1 - smoothstep(0.015, 0.22, tVelMag) : 1);
      const tVel = transState ? Math.max(Math.abs(tVelX), transState.vel || 0) : 0;
      const tVelAbsY = Math.abs(tVelY);
      const audioTwinkle = 1.0 + sound.bass * 0.18 + sound.treble * 0.14;
      const tSep = transState ? transState.sep : 0;
      const tAmbientPan = transState ? transState.ambientPan : 0;
      const tAmbientPanY = transState ? (transState.ambientPanY || 0) : 0;
      const tMotePan = transState ? transState.motePan : 0;
      const tMotePanY = transState ? (transState.motePanY || 0) : 0;
      const tStreakBoost = transState ? (transState.streakBoost || 1) : 1;
      const tFlash = clamp((transState ? transState.flash : 0) + sound.mids * 0.12 + sound.level * 0.18, 0, 1);
      const tSmokeDim = transState ? transState.smokeDim : 1.0;

      ambientCtx.setTransform(bgDpr, 0, 0, bgDpr, 0, 0);
      ambientCtx.fillStyle = `rgb(${BACKGROUND[0]},${BACKGROUND[1]},${BACKGROUND[2]})`;
      ambientCtx.fillRect(0, 0, viewW, viewH);
      if (drawBouquet) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, viewW, viewH);
      }
      moteCtx.setTransform(moteDpr, 0, 0, moteDpr, 0, 0);
      moteCtx.clearRect(0, 0, viewW, viewH);

      // 1) Continuous seamless full-bleed smoke backdrop with 3D camera parallax & whip stretch
      const coverScale = Math.max(viewW / WIDTH, viewH / HEIGHT) * 1.18;
      const cw = WIDTH * coverScale * (1 + tVel * 0.14);
      const ch = HEIGHT * coverScale * (1 + tVelAbsY * 0.16);
      ambientCtx.save();
      ambientCtx.globalCompositeOperation = "screen";
      // Pass A: slow wide figure-eight drift + parallax pan
      ambientCtx.globalAlpha = smokeIn * (0.24 + tFlash * 0.14) * glowPulse * (0.72 + 0.28 * tSmokeDim);
      ambientCtx.drawImage(
        smokeBG,
        (viewW - cw) * 0.5 + Math.sin(t * 0.22) * 42 + tAmbientPan * 0.24,
        (viewH - ch) * 0.48 + Math.cos(t * 0.17) * 32 + tAmbientPanY * 0.24,
        cw,
        ch
      );
      // Pass B: mirrored counter-drifting veil for rich continuous organic motion
      ambientCtx.globalAlpha = smokeIn * (0.18 + tFlash * 0.10) * (0.85 + 0.15 * Math.cos(t * 0.48)) * (0.75 + 0.25 * tSmokeDim);
      ambientCtx.translate(viewW * 0.5 + Math.cos(t * 0.19) * 48 + tAmbientPan * 0.38, viewH * 0.5 + tAmbientPanY * 0.38);
      ambientCtx.scale(-1.08 - tVel * 0.12, 1.08 + tVelAbsY * 0.12);
      ambientCtx.drawImage(
        smokeBG,
        -cw * 0.5,
        -ch * 0.48 + Math.sin(t * 0.27) * 30,
        cw,
        ch
      );
      ambientCtx.restore();

      // 2) Full-screen pulsing neon magenta aura (pre-baked sprite, 0 allocations/frame!)
      ambientCtx.save();
      ambientCtx.globalCompositeOperation = "screen";
      ambientCtx.globalAlpha = (0.22 + tFlash * 0.18) * smokeIn * glowPulse;
      const auraD = (Math.max(viewW, viewH) * 0.56 + 40 * Math.sin(t * 0.85) + tFlash * 120 + sound.bass * 70) * 2;
      ambientCtx.drawImage(
        auraSprite,
        viewW * 0.50 + tAmbientPan * 0.18 - auraD * 0.5,
        viewH * 0.48 + tAmbientPanY * 0.18 - auraD * 0.5,
        auraD,
        auraD
      );
      ambientCtx.restore();

      // 3) Centered undistorted bouquet scaled cleanly to fill browser height
      const fit = Math.min(viewW / WIDTH, viewH / HEIGHT);
      const offsetX = (viewW - WIDTH * fit) * 0.5;
      const offsetY = (viewH - HEIGHT * fit) * 0.5;

      // Local caustic smoke gently undulating behind the lilies (half-res smokeBG once bouquet exits!)
      if (tSmokeDim > 0.02) {
        ambientCtx.save();
        ambientCtx.translate(offsetX + tAmbientPan * 0.65, offsetY + tAmbientPanY * 0.65);
        ambientCtx.scale(fit * (1 + tVel * 0.18), fit * (1 + tVelAbsY * 0.16));
        ambientCtx.globalCompositeOperation = "screen";
        ambientCtx.globalAlpha = smokeIn * (0.64 + 0.14 * Math.sin(t * 0.58)) * tSmokeDim;
        const lSX = Math.sin(t * 0.34) * 22;
        const lSY = Math.sin(t * 0.26) * 34;
        if (drawBouquet) {
          ambientCtx.drawImage(smokeLayer, lSX, lSY);
        } else {
          ambientCtx.drawImage(smokeBG, lSX, lSY, WIDTH, HEIGHT);
        }
        ambientCtx.restore();
      }

      if (drawBouquet) {
      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(fit, fit);

      // True 3D parallax separation relative to hero lily (depth 1.0):
      // stems lag right (0.60), twisted bud lags slightly (0.78), hero lily stays (1.0), foreground lily races left (1.46)!
      const greenShiftX = tSep * 0.40;
      const budShiftX = tSep * 0.22;

      // Secondary Layer: stems, folded leaves & 120 glowing silky fibers growing upward
      drawLayerAnchored(greenLayer, rootPx[0], rootPx[1], rootPx[0] + greenShiftX, rootPx[1], stemSway, 0.95 + 0.05 * gGrow, Math.max(0.01, gGrow), smoothstep(0.0, 0.45, t));

      // Compute exact moving X,Y of each rising stem tip so EVERY bud rides directly on its stem from frame 1!
      // Twisted lower-right bud rides right up with its growing stem!
      const budTip = getStemTip(budAnchor, gGrow, stemSway);
      const budBreath = 1.0 + Math.sin(t * 1.32 + 2.2) * 0.024 * swayAmt;
      const budRot = stemSway + Math.sin(t * 1.15 + 2.0) * 0.042 * swayAmt;
      drawLayerAnchored(budLayer, budAnchor[0], budAnchor[1], budTip[0] + budShiftX, budTip[1], budRot, budGrow * budBreath, budGrow * budBreath, budAppear);

      // Primary Hero Layer: small pink buds ride BOTH stems from t=0, swell in anticipation, then open petal-by-petal!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const sch of rigSchedules) {
        const rig = lilyRigs[sch.li];
        const tip = getStemTip(rig.worldTip, gGrow, stemSway);
        const tipX = tip[0] + tSep * sch.depthMul;
        const tipY = tip[1];
        const headRot = stemSway + Math.sin(t * (0.90 + sch.li * 0.08) + sch.breathPh) * 0.032 * swayAmt;
        const depthScale = sch.li === 1 ? clamp(1.0 + (tSep / 420) * 0.14, 0.92, 1.16) : 1.0;
        const breath = (1.0 + Math.sin(t * (1.06 + sch.li * 0.12) + sch.breathPh) * 0.020 * swayAmt) * depthScale;

        // Small closed pink bud travels right on the growing stem tip from t=0 -> swells -> fades out as petals burst open!
        const localT = t - sch.bloomStart;
        const cupFade = 1.0 - easeInOut(clamp((localT - 0.10) / 0.72, 0, 1));
        // Grows smoothly from a tiny 0.28 bud on the emerging stem to a plump 1.04 bud before blooming!
        const stemBudScale = (0.28 + 0.76 * easeOutExp(clamp(t / 2.12, 0, 1))) * depthScale;
        const cupPulse = 1.0 + Math.sin(Math.max(0, localT + 0.35) * 5.0) * 0.028 * cupFade;
        if (budAppear * cupFade > 0.01) {
          // Offset scales proportionally with bud size so the calyx stays glued to the rising stem tip!
          drawLayerAnchored(
            rig.cupCanvas,
            rig.cupAnchor[0],
            rig.cupAnchor[1],
            tipX,
            tipY + 54 * stemBudScale,
            headRot,
            stemBudScale * cupPulse,
            stemBudScale * cupPulse,
            budAppear * cupFade
          );
        }

        // Individual outer sepals FIRST -> inner petals SECOND!
        if (localT > 0.0) {
          for (const pet of rig.petalLayers) {
            drawUnfurlingPetal(pet, pet.anchorX, pet.anchorY, tipX, tipY, headRot, localT, breath);
          }

          // Overlapping action: stamens, pistil & anthers emerge gracefully ~320ms after outer sepals part!
          const stamenRaw = clamp((localT - 0.32) / 1.10, 0, 1);
          if (stamenRaw > 0.005) {
            const sp = easeBudSwell(stamenRaw);
            const sa = easeOutExp(clamp(stamenRaw / 0.45, 0, 1));
            drawLayerAnchored(rig.stamenCanvas, rig.stamenAnchor[0], rig.stamenAnchor[1], tipX, tipY, headRot, (0.35 + 0.65 * sp) * breath, (0.30 + 0.70 * sp) * breath, sa);
          }

          // Soft luminous white-pink bloom burst right as the throat opens!
          const burst = Math.sin(clamp((localT - 0.15) / 1.3, 0, 1) * Math.PI);
          if (burst > 0.02) {
            const sz = (240 + 110 * burst) * 2;
            ctx.globalAlpha = 0.28 * burst;
            ctx.drawImage(sprDotPink, tipX - sz * 0.5, tipY - 40 - sz * 0.5, sz, sz);
            ctx.globalAlpha = 1.0;
          }
        }
      }
      ctx.restore();
      ctx.restore();
      }

      // 4) Ultra-fast sprite-based rising sparkles & true vector-aligned optical motion-blur streaks!
      moteCtx.save();
      moteCtx.globalCompositeOperation = "screen";
      const invViewW = 1 / Math.max(1, viewW);
      const invViewH = 1 / Math.max(1, viewH);
      const streakActive = tVelMag > 0.015;
      const clampedMag = clamp(tVelMag, 0, 1.4);
      const streakFade = streakActive ? smoothstep(0.012, 0.24, clampedMag) : 0;
      const starGrow = reducedMotion ? 1 : clamp(tStarGrow, 0, 1);
      const dirCos = streakActive ? tVelX / tVelMag : 1;
      const dirSin = streakActive ? tVelY / tVelMag : 0;
      const m00 = dirCos * moteDpr, m01 = dirSin * moteDpr;
      const m10 = -dirSin * moteDpr, m11 = dirCos * moteDpr;
      const streakHeadRatio = 112 / 128;
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const depth = m.depth;
        const nyRaw = m.ny0 - t * m.vy + tMotePanY * depth * invViewH;
        const ny = (((nyRaw % 1.08) + 1.08) % 1.08) - 0.04;
        const nxBase = m.nx0 + t * m.vx + Math.sin(t * m.spd * 0.65 + m.ph) * 0.022 + tMotePan * depth * invViewW;
        const nx = (((nxBase % 1.12) + 1.12) % 1.12) - 0.06;
        const edgeFade = smoothstep(-0.02, 0.10, ny) * smoothstep(1.02, 0.90, ny);
        if (edgeFade <= 0.01) continue;
        const twRaw = 0.5 + 0.5 * Math.sin(t * m.spd * 1.9 + m.ph);
        const tw = 0.25 + 0.75 * twRaw * twRaw;
        const a = clamp((tw * m.alphaMul + clampedMag * 0.40 * depth) * edgeFade * smokeIn, 0, 1);
        if (a <= 0.02) continue;
        const mx = nx * viewW, my = ny * viewH;
        const d = (m.star ? m.baseD * (0.75 + 0.45 * tw) : m.baseD) * audioTwinkle;
        const headSpr = m.warm ? sprDotWarm : sprDotPink;
        if (streakActive && streakFade > 0.008) {
          const streakLen = Math.max(d * 0.9, clampedMag * depth * m.streakMul * tStreakBoost);
          const streakThick = Math.max(3.0, (m.star ? 10.5 : 8.0) * (0.75 + 0.25 * depth) * (1 - clamp(clampedMag * 0.22, 0, 0.30)));
          const stSpr = m.warm ? sprStreakWarm : sprStreakPink;
          // Align tail strictly opposite to the true 2D motion vector (dx, dy)!
          moteCtx.setTransform(m00, m01, m10, m11, mx * moteDpr, my * moteDpr);
          moteCtx.globalAlpha = a * streakFade;
          moteCtx.drawImage(stSpr, -streakLen * streakHeadRatio, -streakThick * 0.5, streakLen, streakThick);
        }
        moteCtx.setTransform(moteDpr, 0, 0, moteDpr, 0, 0);
        if (starGrow < 0.995) {
          const headD = Math.max(2.6, m.baseD * 0.48 * (1 - clamp(clampedMag * 0.28, 0, 0.42)));
          if (m.star) {
            // Smoothly shrink/fade the moving dot as the 4-point star grows outward from a tiny pinpoint!
            const dotA = a * 0.92 * (1 - smoothstep(0.28, 0.95, starGrow));
            if (dotA > 0.01) {
              moteCtx.globalAlpha = dotA;
              moteCtx.drawImage(headSpr, mx - headD * 0.5, my - headD * 0.5, headD, headD);
            }
            const starScale = 0.24 + 0.76 * starGrow;
            const starA = a * smoothstep(0.02, 0.72, starGrow);
            if (starA > 0.01) {
              const sd = d * starScale;
              moteCtx.globalAlpha = starA;
              moteCtx.drawImage(m.spr, mx - sd * 0.5, my - sd * 0.5, sd, sd);
            }
          } else {
            const dd = headD + (d - headD) * starGrow;
            moteCtx.globalAlpha = a * (0.92 + 0.08 * starGrow);
            moteCtx.drawImage(m.spr, mx - dd * 0.5, my - dd * 0.5, dd, dd);
          }
        } else {
          moteCtx.globalAlpha = a;
          moteCtx.drawImage(m.spr, mx - d * 0.5, my - d * 0.5, d, d);
        }
      }
      moteCtx.setTransform(moteDpr, 0, 0, moteDpr, 0, 0);
      moteCtx.restore();

    }

    // Expose tiny test hook for automated checks
    let startTime = earlyOriginMs;
    let transitionStart = null;
    let transitionQueued = false;
    let pickerExitStart = null;
    let starGrowStart = null;
    const STAR_GROW_MS = 1150;
    let songSelectStart = null;
    let songSelectSettled = false;
    let menuPaused = false;
    let selectedSongId = null;
    let transitionOverlay = null;
    let transitionSweep = null;
    let transitionSweepV = null;
    let flowerPaused = true;
    let transitionSettled = false;
    let settledBloomTime = 0;
    let inspectFrozen = false;
    const songMenu = document.querySelector(".song-menu");
    const songPage = document.querySelector(".song-page");
    const cakeScene = songPage.querySelector(".cake-scene");
    if (seekParam !== null) {
      songMenu.style.display = "none";
      songMenu.style.opacity = "0";
      songMenu.inert = true;
      songMenu.setAttribute("aria-hidden", "true");
    }
    const menuVignette = songMenu.querySelector(".song-menu__vignette");
    const menuHeader = songMenu.querySelector(".song-menu__header");
    const cardLovers = songMenu.querySelector(".song-card--lovers");
    const cardDark = songMenu.querySelector(".song-card--dark");
    const menuTitleEl = menuHeader?.querySelector(".song-menu__ascii-title") || null;
    const pickerBlurGroups = [
      { blurEl: mbMenuTitleBlur, els: [menuTitleEl].filter(Boolean) },
      { blurEl: mbMenuLoversBlur, els: [cardLovers?.querySelector(".song-art"), cardLovers?.querySelector(".song-meta")].filter(Boolean) },
      { blurEl: mbMenuDarkBlur, els: [cardDark?.querySelector(".song-art"), cardDark?.querySelector(".song-meta")].filter(Boolean) },
    ];
    if (seekParam === null) requestAnimationFrame(() => songMenu.classList.add("is-open"));
    const vinylPlayer = document.querySelector(".vinyl-player");
    const vinylCover = document.getElementById("vinyl-cover");
    const vinylSleeveCover = document.getElementById("vinyl-sleeve-cover");
    const vinylPlayPause = document.getElementById("vinyl-play-pause");
    const continueHint = songPage.querySelector(".continue-hint");
    const cakeGif = songPage.querySelector(".cake-scene__gif");
    const cakeTitle = songPage.querySelector(".cake-title");
    const cakeWish = songPage.querySelector(".cake-wish");
    const cakeLetter = songPage.querySelector(".cake-letter");
    const letterModal = document.getElementById("letter-modal");
    const letterCloseBtn = letterModal?.querySelector(".letter-modal__close");
    const cakeStickers = songPage.querySelectorAll(".cake-sticker");
    const cakePolaroid = songPage.querySelector(".cake-polaroid");
    const cakeLyrics = document.getElementById("cake-lyrics");

    let letterHideTimer = null;
    let letterOpenedByKeyboard = false;

    function setLetterOpen(open, restoreFocus = false) {
      if (!letterModal || !cakeLetter) return;
      clearTimeout(letterHideTimer);
      if (open) {
        letterModal.hidden = false;
        letterModal.setAttribute("aria-hidden", "false");
        cakeLetter.setAttribute("aria-expanded", "true");
        cakeLetter.classList.add("is-open");
        cakeLetter.blur();
        requestAnimationFrame(() => {
          letterModal.classList.add("is-open");
          if (letterCloseBtn) letterCloseBtn.focus({ preventScroll: true });
        });
      } else {
        const shouldRestore = restoreFocus && letterOpenedByKeyboard && cakeLetter.classList.contains("is-revealed");
        letterOpenedByKeyboard = false;
        letterModal.classList.remove("is-open");
        letterModal.setAttribute("aria-hidden", "true");
        cakeLetter.setAttribute("aria-expanded", "false");
        cakeLetter.classList.remove("is-open");
        letterHideTimer = setTimeout(() => {
          if (!letterModal.classList.contains("is-open")) letterModal.hidden = true;
        }, 560);
        if (shouldRestore) {
          cakeLetter.focus({ preventScroll: true });
        } else if (document.activeElement === cakeLetter) {
          cakeLetter.blur();
        }
      }
    }
    if (cakeLetter && letterModal) {
      cakeLetter.addEventListener("click", (e) => {
        letterOpenedByKeyboard = e.detail === 0;
        setLetterOpen(true);
      });
      letterModal.querySelectorAll("[data-letter-close]").forEach((el) => {
        el.addEventListener("click", (e) => setLetterOpen(false, e.detail === 0));
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && letterModal.classList.contains("is-open")) setLetterOpen(false, true);
      });
    }
    const songCoverSources = {
      lovers: "idrk/assets/embrace.png",
      dark: "idrk/assets/betterinthedark.png"
    };
    const songAudio = {
      lovers: document.getElementById("lovers-rock-audio"),
      dark: document.getElementById("better-in-the-dark-audio")
    };
    let activeSongAudio = null;

    function connectAudioVisualizer(audio) {
      // Web Audio can mute native playback of local file:// media.
      if (!AudioContextConstructor || window.location.protocol === "file:") return;

      try {
        if (!audioContext) {
          audioContext = new AudioContextConstructor();
          audioAnalyser = audioContext.createAnalyser();
          audioAnalyser.fftSize = 1024;
          audioAnalyser.smoothingTimeConstant = 0.72;
          audioFrequencyData = new Uint8Array(audioAnalyser.frequencyBinCount);
          audioAnalyser.connect(audioContext.destination);
        }

        if (!audioSources.has(audio)) {
          const source = audioContext.createMediaElementSource(audio);
          source.connect(audioAnalyser);
          audioSources.set(audio, source);
        }

        if (audioContext.state === "suspended") {
          audioContext.resume().catch((error) => {
            console.warn("Audio visualization could not resume; playback will continue.", error);
          });
        }
      } catch (error) {
        console.warn("Audio visualization is unavailable; playback will continue.", error);
      }
    }

    function averageAudioBand(lowHz, highHz, binHz) {
      const start = Math.max(1, Math.floor(lowHz / binHz));
      const end = Math.min(audioFrequencyData.length, Math.ceil(highHz / binHz));
      let total = 0;
      for (let i = start; i < end; i++) total += audioFrequencyData[i];
      return total / Math.max(1, end - start) / 255;
    }

    function updateAudioReactive() {
      let bass = 0;
      let mids = 0;
      let treble = 0;

      if (audioAnalyser && audioFrequencyData && audioContext?.state === "running" && activeSongAudio && !activeSongAudio.paused) {
        audioAnalyser.getByteFrequencyData(audioFrequencyData);
        const binHz = audioContext.sampleRate / audioAnalyser.fftSize;
        audioBandReadings.bass = averageAudioBand(35, 180, binHz);
        audioBandReadings.mids = averageAudioBand(180, 2200, binHz);
        audioBandReadings.treble = averageAudioBand(2200, 10000, binHz);
        bass = clamp((audioBandReadings.bass - 0.30) * 1.6, 0, 1);
        mids = clamp((audioBandReadings.mids - 0.30) * 1.6, 0, 1);
        treble = clamp((audioBandReadings.treble - 0.30) * 1.6, 0, 1);
      } else {
        audioBandReadings.bass = 0;
        audioBandReadings.mids = 0;
        audioBandReadings.treble = 0;
      }

      const level = clamp(bass * 0.52 + mids * 0.31 + treble * 0.17, 0, 1);
      const bassRate = bass > audioReactive.bass ? 0.42 : 0.12;
      const midsRate = mids > audioReactive.mids ? 0.42 : 0.12;
      const trebleRate = treble > audioReactive.treble ? 0.42 : 0.12;
      const levelRate = level > audioReactive.level ? 0.42 : 0.12;
      audioReactive.bass += (bass - audioReactive.bass) * bassRate;
      audioReactive.mids += (mids - audioReactive.mids) * midsRate;
      audioReactive.treble += (treble - audioReactive.treble) * trebleRate;
      audioReactive.level += (level - audioReactive.level) * levelRate;
      return audioReactive;
    }

    function updateVinylPlaybackControls() {
      const isPlaying = Boolean(activeSongAudio && !activeSongAudio.paused);
      vinylPlayPause.classList.toggle("is-playing", isPlaying);
      vinylPlayPause.setAttribute("aria-label", isPlaying ? "Pause song" : "Play song");
      vinylPlayPause.title = isPlaying ? "Pause song" : "Play song";
      vinylPlayPause.setAttribute("aria-pressed", String(isPlaying));
    }

    function playSelectedSong(songId) {
      if (activeSongAudio) {
        activeSongAudio.pause();
        activeSongAudio.currentTime = 0;
      }

      const nextAudio = songAudio[songId] || songAudio.lovers;
      activeSongAudio = nextAudio;
      nextAudio.volume = 0.5;
      nextAudio.currentTime = 0;
      connectAudioVisualizer(nextAudio);
      nextAudio.play().catch(() => {});
    }

    Object.values(songAudio).forEach((audio) => {
      audio.addEventListener("play", updateVinylPlaybackControls);
      audio.addEventListener("pause", updateVinylPlaybackControls);
      audio.addEventListener("ended", updateVinylPlaybackControls);
    });
    vinylPlayPause.addEventListener("click", () => {
      if (!activeSongAudio) return;
      if (activeSongAudio.paused) {
        activeSongAudio.play().catch(() => {});
      } else {
        activeSongAudio.pause();
      }
    });

    function setVinylCover(songId) {
      const sourceKey = songCoverSources[songId];
      const cover = sourceKey && window.SONG_ART_SOURCES?.[sourceKey];
      if (!cover || !vinylCover || !vinylSleeveCover) return;
      vinylCover.src = cover;
      vinylSleeveCover.src = cover;
      vinylCover.alt = "";
      vinylSleeveCover.alt = "";
    }
    const BLOOM_DONE = 4.8;
    const ANTICIP_MS = reducedMotion ? 0 : 160;
    const FLOWER_EXIT_MS = reducedMotion ? 265 : 680;
    const MENU_START_MS = reducedMotion ? 90 : 410;
    const MENU_IN_MS = reducedMotion ? 310 : 750;
    const TRANSITION_TOTAL_MS = Math.max(ANTICIP_MS + FLOWER_EXIT_MS, MENU_START_MS + MENU_IN_MS) + 95;
    const PICKER_EXIT_MS = reducedMotion ? 300 : 2200;
    const PICKER_BLOOM_HANDOFF_MS = reducedMotion ? 180 : 460;
    const PICKER_ANTICIP_MS = reducedMotion ? 0 : 140;
    const MENU_ANTICIP_MS = reducedMotion ? 0 : 190;
    const MENU_EXIT_MS = reducedMotion ? 265 : 1450;
    const PAGE_START_MS = reducedMotion ? 0 : 400;
    const PAGE_IN_MS = reducedMotion ? 290 : 2400;
    const SONG_SELECT_TOTAL_MS = Math.max(MENU_ANTICIP_MS + MENU_EXIT_MS, PAGE_START_MS + PAGE_IN_MS);
    const AMBIENT_FRAME_MS = 1000 / 60;
    let lastAmbientFrame = 0;

    drawSettledAmbient = () => {
      if (!transitionSettled && !songSelectSettled) return;
      transStateBuf.vel = 0;
      transStateBuf.velX = 0;
      transStateBuf.velY = 0;
      transStateBuf.sep = 0;
      transStateBuf.ambientPan = reducedMotion ? 0 : -viewW * 0.231;
      transStateBuf.ambientPanY = (!songSelectSettled || reducedMotion) ? 0 : -viewH * 0.26;
      transStateBuf.motePan = reducedMotion ? 0 : -viewW * 2.40;
      transStateBuf.motePanY = (!songSelectSettled || reducedMotion) ? 0 : -viewH * 1.95;
      transStateBuf.streakBoost = 1;
      transStateBuf.flash = 0;
      transStateBuf.smokeDim = songSelectSettled ? 1.0 : 0.58;
      renderAt(settledBloomTime, false, transStateBuf);
    };

    const transStateBuf = {
      vel: 0,
      velX: 0,
      velY: 0,
      sep: 0,
      ambientPan: 0,
      ambientPanY: 0,
      motePan: 0,
      motePanY: 0,
      streakBoost: 1,
      flash: 0,
      smokeDim: 1,
      starGrow: null,
    };
    const blurCache = new WeakMap();
    const blurElCache = new WeakMap();
    let trailSnapshotReady = false;

    function setBlurFilter(el, blurEl, blurAmt, axis = "x") {
      if (!el || !blurEl) return false;
      const clamped = clamp(blurAmt, 0, 18);
      const isOff = reducedMotion || clamped < 0.25;
      const quantized = isOff
        ? "0 0"
        : axis === "y"
          ? `0 ${clamped.toFixed(1)}`
          : `${clamped.toFixed(1)} 0`;
      if (blurElCache.get(blurEl) !== quantized) {
        blurElCache.set(blurEl, quantized);
        blurEl.setAttribute("stdDeviation", quantized);
      }
      const nextFilter = isOff ? "none" : `url(#${blurEl.id.replace(/-blur$/, "")})`;
      if (blurCache.get(el) !== nextFilter) {
        blurCache.set(el, nextFilter);
        el.style.filter = nextFilter;
      }
      return !isOff;
    }

    function setBlurGroup(group, blurAmt, axis = "x") {
      if (!group || !group.blurEl || !group.els.length) return false;
      let active = false;
      for (let i = 0; i < group.els.length; i++) {
        active = setBlurFilter(group.els[i], group.blurEl, blurAmt, axis) || active;
      }
      return active;
    }

    function clearPickerBlurs() {
      for (const group of pickerBlurGroups) setBlurGroup(group, 0, "x");
    }

    // Crisp cinematic whip-pan easing curve (snappy launch, fast mid-flight whip, silky feather settle)
    const easeWhip = (t) => cubicBezierY(t, 0.62, 0.0, 0.20, 1.0);
    function curveVel(fn, u, eps = 0.02, norm = 2.6) {
      const a = fn(clamp(u - eps, 0, 1));
      const b = fn(clamp(u + eps, 0, 1));
      return clamp(Math.abs(b - a) / (2 * eps * norm), 0, 1);
    }

    function computeExitPose(elapsedMs) {
      if (reducedMotion) {
        const u = clamp(elapsedMs / FLOWER_EXIT_MS, 0, 1);
        const e = easeInOut(u);
        return {
          exitX: -viewW * 0.14 * e,
          arcY: 0,
          exitZ: -40 * e,
          yaw: 0,
          roll: 0,
          skewX: 0,
          stretchX: 1,
          scale: 1 - 0.04 * e,
          opacity: 1 - e,
          vel: 0,
          sep: 0,
        };
      }

      if (elapsedMs < ANTICIP_MS) {
        const a = clamp(elapsedMs / ANTICIP_MS, 0, 1);
        const ae = easeOutExp(a);
        const settle = Math.sin(a * Math.PI);
        return {
          exitX: viewW * 0.048 * ae,
          arcY: -viewH * 0.014 * settle,
          exitZ: -48 * ae,
          yaw: 9.5 * ae,
          roll: 1.6 * ae,
          skewX: -2.4 * settle,
          stretchX: 1.0,
          scale: 1.0 - 0.022 * ae,
          opacity: 1.0,
          vel: 0.06 * settle,
          sep: -22 * ae,
        };
      }

      const u = clamp((elapsedMs - ANTICIP_MS) / FLOWER_EXIT_MS, 0, 1);
      // Fast explosive whip accelerating strongly past center
      const p = cubicBezierY(u, 0.56, 0.0, 0.86, 0.42);
      const du = 0.02;
      const pPrev = cubicBezierY(clamp(u - du, 0, 1), 0.56, 0.0, 0.86, 0.42);
      const pNext = cubicBezierY(clamp(u + du, 0, 1), 0.56, 0.0, 0.86, 0.42);
      const rawSlope = (pNext - pPrev) / (2 * du);
      const velBell = Math.sin(clamp(u * 1.08, 0, 1) * Math.PI);
      const vel = clamp(rawSlope * 0.42 * 0.65 + velBell * 0.62, 0, 1);

      const startX = viewW * 0.048;
      const endX = -viewW * 1.24;
      const exitX = startX + (endX - startX) * p;
      const arcY = -Math.sin(u * Math.PI) * viewH * 0.048 + 18 * p;
      // Surge toward camera mid-whip then swing back into deep space
      const exitZ = -48 * (1 - u) + Math.sin(clamp(u * 1.25, 0, 1) * Math.PI) * 165 - 240 * p;
      const yaw = 9.5 - 66 * cubicBezierY(u, 0.42, 0.0, 0.78, 0.72);
      const roll = 1.6 - 7.8 * p;
      const skewX = 16.5 * vel;
      const stretchX = 1 + 0.16 * vel;
      const scale = 0.978 + 0.09 * Math.sin(u * Math.PI) - 0.10 * p;
      const opacity = 1 - smoothstep(0.64, 0.98, u);
      const sep = -22 + 245 * cubicBezierY(u, 0.35, 0.0, 0.7, 1.0);

      return { exitX, arcY, exitZ, yaw, roll, skewX, stretchX, scale, opacity, vel, sep };
    }

    function formatPoseTransform(pose) {
      return `translate3d(${pose.exitX.toFixed(1)}px, ${pose.arcY.toFixed(1)}px, ${pose.exitZ.toFixed(1)}px) rotateY(${pose.yaw.toFixed(2)}deg) rotateZ(${pose.roll.toFixed(2)}deg) skewX(${pose.skewX.toFixed(2)}deg) scale3d(${(pose.scale * pose.stretchX).toFixed(3)}, ${pose.scale.toFixed(3)}, 1)`;
    }

    function resetMenuParts() {
      if (menuHeader) {
        menuHeader.style.transform = "";
        menuHeader.style.opacity = "";
      }
      cardLovers.style.transform = "";
      cardLovers.style.opacity = "";
      delete cardLovers.dataset.selected;
      cardDark.style.transform = "";
      cardDark.style.opacity = "";
      delete cardDark.dataset.selected;
    }

    function ensureOverlays() {
      const stage = document.querySelector(".stage");
      if (!transitionOverlay) {
        transitionOverlay = document.createElement("div");
        transitionOverlay.className = "transition-black";
        stage.appendChild(transitionOverlay);
      }
      if (!transitionSweep) {
        transitionSweep = document.createElement("div");
        transitionSweep.className = "transition-sweep";
        stage.appendChild(transitionSweep);
      }
      if (!transitionSweepV) {
        transitionSweepV = document.createElement("div");
        transitionSweepV.className = "transition-sweep transition-sweep--vertical";
        stage.appendChild(transitionSweepV);
      }
    }

    function resetTransition() {
      if (songPage.contains(document.activeElement) || vinylPlayer?.contains(document.activeElement)) document.activeElement.blur();
      transitionStart = null;
      transitionQueued = false;
      pickerExitStart = null;
      starGrowStart = null;
      songSelectStart = null;
      songSelectSettled = false;
      menuPaused = false;
      selectedSongId = null;
      flowerPaused = true;
      transitionSettled = false;
      trailSnapshotReady = false;
      transStateBuf.vel = 0;
      transStateBuf.velX = 0;
      transStateBuf.velY = 0;
      transStateBuf.sep = 0;
      transStateBuf.ambientPan = 0;
      transStateBuf.ambientPanY = 0;
      transStateBuf.motePan = 0;
      transStateBuf.motePanY = 0;
      transStateBuf.streakBoost = 1;
      transStateBuf.flash = 0;
      transStateBuf.smokeDim = 1;
      transStateBuf.smokeIn = 1;
      canvas.style.display = "none";
      canvas.style.transform = "translate3d(0, 0, 0)";
      canvas.style.opacity = "0";
      moteCanvas.style.opacity = "";
      canvas.style.willChange = "";
      setBlurFilter(canvas, mbFlowerBlur, 0, "x");
      clearPickerBlurs();
      setBlurFilter(songMenu, mbMenuUpBlur, 0, "y");
      setBlurFilter(songPage, mbPageBlur, 0, "y");
      for (const trail of flowerTrails) {
        trail.canvas.style.display = "none";
        trail.canvas.style.opacity = "0";
        trail.canvas.style.transform = "translate3d(0, 0, 0)";
        trail.canvas.style.willChange = "";
      }
      for (const mote of motes) mote.nx0 = mote.nxHome;
      if (transitionOverlay) transitionOverlay.style.opacity = "0";
      if (transitionSweep) {
        transitionSweep.style.display = "none";
        transitionSweep.style.opacity = "0";
        transitionSweep.style.transform = "translate3d(-100vw, 0, 0) skewX(-14deg)";
      }
      if (transitionSweepV) {
        transitionSweepV.style.display = "none";
        transitionSweepV.style.opacity = "0";
        transitionSweepV.style.transform = "translate3d(0, 100vh, 0)";
      }
      songMenu.classList.add("is-visible");
      delete songMenu.dataset.transitioning;
      songMenu.style.display = "";
      songMenu.style.opacity = "1";
      songMenu.style.transform = "translate3d(0, 0, 0)";
      songMenu.style.willChange = "";
      songMenu.style.pointerEvents = "auto";
      songMenu.inert = false;
      songMenu.setAttribute("aria-hidden", "false");
      if (menuVignette) menuVignette.style.opacity = "";
      songPage.classList.remove("is-visible");
      songPage.classList.remove("is-blooming");
      if (continueHint) continueHint.disabled = true;
      cakeGif.removeAttribute("src");
      if (cakeTitle) cakeTitle.classList.remove("is-revealed");
      if (cakeWish) cakeWish.classList.remove("is-revealed");
      if (cakeLetter) cakeLetter.classList.remove("is-revealed", "is-open");
      if (letterModal) {
        letterModal.classList.remove("is-open");
        letterModal.setAttribute("aria-hidden", "true");
        letterModal.hidden = true;
      }
      cakeStickers.forEach((el) => el.classList.remove("is-revealed"));
      if (cakePolaroid) cakePolaroid.classList.remove("is-revealed");
      if (cakeLyrics) cakeLyrics.classList.remove("is-revealed");
      if (vinylPlayer) vinylPlayer.classList.remove("is-visible");
      if (activeSongAudio) {
        activeSongAudio.pause();
        activeSongAudio.currentTime = 0;
        activeSongAudio = null;
      }
      updateVinylPlaybackControls();
      delete songPage.dataset.phase;
      delete songPage.dataset.canContinue;
      delete songPage.dataset.song;
      songPage.style.display = "none";
      songPage.style.opacity = "0";
      songPage.style.transform = "translate3d(0, 0, 0)";
      songPage.style.willChange = "";
      cakeScene.style.opacity = "";
      cakeScene.style.transform = "translate3d(-50%, -50%, 0)";
      setBlurFilter(cakeScene, mbPageBlur, 0, "y");
      songPage.inert = true;
      songPage.setAttribute("aria-hidden", "true");
      resetMenuParts();
    }

    function captureTrailSnapshot() {
      if (reducedMotion || trailSnapshotReady) return;
      trailSnapshotReady = true;
      for (let i = 0; i < flowerTrails.length; i++) {
        const trail = flowerTrails[i];
        const w = trail.canvas.width, h = trail.canvas.height;
        trail.ctx.setTransform(1, 0, 0, 1, 0, 0);
        trail.ctx.clearRect(0, 0, w, h);
        trail.ctx.drawImage(canvas, 0, 0, w, h);
        trail.canvas.style.display = "block";
        trail.canvas.style.willChange = "transform, opacity";
      }
    }

    function beginTransition(now) {
      ensureOverlays();
      transitionOverlay.style.opacity = "0";
      transitionSweep.style.opacity = "0";
      transitionSweep.style.display = reducedMotion ? "none" : "block";
      canvas.style.display = "block";
      canvas.style.willChange = "transform, opacity";
      songMenu.style.willChange = "transform, opacity";
      transitionStart = now;
      transitionSettled = false;
      trailSnapshotReady = false;
      songMenu.dataset.transitioning = "true";
      captureTrailSnapshot();
    }

    function requestTransition() {
      if (transitionStart !== null || transitionQueued) return;
      const now = performance.now();
      if ((now - startTime) * 0.001 * SPEED >= BLOOM_DONE) beginTransition(now);
      else transitionQueued = true;
    }

    function drawFlowerTrails(elapsedMs, mainPose) {
      if (reducedMotion || mainPose.vel <= 0.02 || mainPose.opacity <= 0.01) {
        for (const trail of flowerTrails) trail.canvas.style.opacity = "0";
        return;
      }
      if (!trailSnapshotReady) captureTrailSnapshot();
      // Tight 180-degree shutter-angle sampling scaled by instantaneous velocity (zero double-vision ghost steps!)
      const shutterSpan = 0.45 + 0.55 * mainPose.vel;
      const lags = [8, 16, 25, 35, 46, 58];
      const weights = [0.30, 0.24, 0.18, 0.125, 0.08, 0.045];
      for (let i = 0; i < flowerTrails.length; i++) {
        const trail = flowerTrails[i];
        const lagPose = computeExitPose(Math.max(0, elapsedMs - lags[i] * shutterSpan));
        trail.canvas.style.transform = formatPoseTransform(lagPose);
        trail.canvas.style.opacity = String(clamp(weights[i] * mainPose.vel * 1.45 * mainPose.opacity, 0, 0.42));
      }
    }

    function applyTransitionFrame(elapsed, bloomTime) {
      ensureOverlays();
      const exitDone = elapsed >= ANTICIP_MS + FLOWER_EXIT_MS;
      const pose = computeExitPose(elapsed);

      // Menu arrival curve (overlaps exit with NO dead pause!)
      const menuRaw = clamp((elapsed - MENU_START_MS) / MENU_IN_MS, 0, 1);
      const menuEase = easeOutExp(menuRaw);
      const menuVel = reducedMotion ? 0 : curveVel(easeOutExp, menuRaw, 0.012, 4.95) * smoothstep(0.0, 0.06, menuRaw);
      const menuSettled = elapsed >= TRANSITION_TOTAL_MS;

      // Ambient parallax + mote warp-streak velocity during leftward whip
      const ambientPan = reducedMotion
        ? 0
        : -viewW * 0.42 * smoothstep(ANTICIP_MS * 0.6, ANTICIP_MS + FLOWER_EXIT_MS, elapsed) * (1 - 0.45 * menuEase);
      const moteVel = reducedMotion ? 0 : clamp(pose.vel * (1 - exitDone) + menuVel * 0.72, 0, 1);
      const motePan = reducedMotion
        ? 0
        : -viewW * (1.85 * easeInOut(clamp(elapsed / (ANTICIP_MS + FLOWER_EXIT_MS), 0, 1)) + 0.55 * menuEase);
      const flash = reducedMotion ? 0 : Math.sin(clamp((elapsed - 220) / 520, 0, 1) * Math.PI);
      const smokeDim = 1.0 - 0.42 * menuEase;

      // Negative velX matches leftward whip-pan so starlight tails trail RIGHT behind the motion!
      transStateBuf.vel = moteVel;
      transStateBuf.velX = -moteVel;
      transStateBuf.velY = 0;
      transStateBuf.sep = pose.sep;
      transStateBuf.ambientPan = ambientPan;
      transStateBuf.ambientPanY = 0;
      transStateBuf.motePan = motePan;
      transStateBuf.motePanY = 0;
      transStateBuf.streakBoost = reducedMotion ? 1 : 1.35;
      transStateBuf.flash = flash;
      transStateBuf.smokeDim = smokeDim;
      transStateBuf.smokeIn = easeOutExp(clamp(bloomTime / 1.0, 0, 1));

      // Render flowers + warp motes + parallax smoke (zero allocations!)
      renderAt(bloomTime, !exitDone, transStateBuf);

      if (!exitDone) {
        canvas.style.transform = formatPoseTransform(pose);
        canvas.style.opacity = String(pose.opacity);
        // True horizontal optical blur fused with 6 tight shutter-angle trail samples!
        setBlurFilter(canvas, mbFlowerBlur, reducedMotion ? 0 : clamp(pose.vel * 16.5, 0, 18), "x");
        drawFlowerTrails(elapsed, pose);
      } else if (!flowerPaused || trailSnapshotReady) {
        canvas.style.opacity = "0";
        canvas.style.display = "none";
        canvas.style.willChange = "";
        setBlurFilter(canvas, mbFlowerBlur, 0, "x");
        for (const trail of flowerTrails) {
          trail.canvas.style.opacity = "0";
          trail.canvas.style.display = "none";
          trail.canvas.style.willChange = "";
        }
        trailSnapshotReady = false;
        flowerPaused = true;
      }

      // Luminous diagonal neon-rose light sweep bridging the whip-pan cut
      if (!reducedMotion && elapsed > 180 && elapsed < 920) {
        const sw = clamp((elapsed - 180) / 680, 0, 1);
        const swE = cubicBezierY(sw, 0.32, 0.0, 0.25, 1.0);
        const swX = viewW * (1.25 - 2.5 * swE);
        const swAlpha = Math.sin(sw * Math.PI) * 0.78;
        transitionSweep.style.transform = `translate3d(${swX.toFixed(1)}px, 0, 0) skewX(-16deg) scaleX(${(1 + moteVel * 0.65).toFixed(3)})`;
        transitionSweep.style.opacity = String(swAlpha);
      } else if (transitionSweep.style.display !== "none") {
        transitionSweep.style.opacity = "0";
        transitionSweep.style.display = "none";
      }

      // Subtle atmospheric vignette deepening to frame the song menu (kept lush so neon smoke stays vivid!)
      transitionOverlay.style.opacity = String(clamp(0.26 * smoothstep(0.15, 0.85, menuRaw) + 0.14 * flash, 0, 0.36));

      // 3D Whip-Pan Arrival of Song Menu (shared perspective frustum + directional X blur + staggered depth cards!)
      if (menuRaw > 0.002 && !menuSettled) {
        songMenu.classList.add("is-visible");
        songMenu.dataset.transitioning = "true";
        const menuOpacity = easeOutExp(clamp(menuRaw / 0.36, 0, 1));
        const mx = reducedMotion ? viewW * 0.08 * (1 - menuEase) : viewW * 0.54 * (1 - menuEase);
        const mz = reducedMotion ? 0 : -230 * (1 - menuEase);
        const myaw = reducedMotion ? 0 : 26 * (1 - menuEase);
        const mroll = reducedMotion ? 0 : 2.8 * (1 - menuEase);
        const mskew = reducedMotion ? 0 : -11.5 * menuVel;
        const mscale = reducedMotion ? 0.98 + 0.02 * menuEase : 0.89 + 0.11 * menuEase;

        songMenu.style.opacity = String(menuOpacity);
        songMenu.style.transform = `translate3d(${mx.toFixed(1)}px, 0, ${mz.toFixed(1)}px) rotateY(${myaw.toFixed(2)}deg) rotateZ(${mroll.toFixed(2)}deg) skewX(${mskew.toFixed(2)}deg) scale(${mscale.toFixed(3)})`;

        // Volumetric depth stagger + per-element directional optical blur for header and corner artworks
        const headU = clamp((elapsed - (MENU_START_MS - 15)) / (MENU_IN_MS * 0.88), 0, 1);
        const headE = easeOutExp(headU);
        const headVel = reducedMotion ? 0 : clamp(menuVel * 0.65 + curveVel(easeOutExp, headU, 0.012, 4.95) * 0.40, 0, 1);
        if (menuHeader) {
          menuHeader.style.opacity = String(easeOutExp(clamp(headU / 0.45, 0, 1)));
          menuHeader.style.transform = reducedMotion
            ? ""
            : `perspective(1150px) translate3d(${(viewW * 0.10 * (1 - headE)).toFixed(1)}px, ${(-16 * (1 - headE)).toFixed(1)}px, ${(-90 * (1 - headE)).toFixed(1)}px)`;
        }
        setBlurGroup(pickerBlurGroups[0], headVel * 15.0, "x");

        const c1U = clamp((elapsed - (MENU_START_MS + 15)) / (MENU_IN_MS * 0.92), 0, 1);
        const c1Fn = (t) => cubicBezierY(t, 0.20, 1.09, 0.36, 1.0);
        const c1E = c1Fn(c1U);
        const c1Vel = reducedMotion ? 0 : clamp(menuVel * 0.60 + curveVel(c1Fn, c1U, 0.02, 4.57) * 0.45, 0, 1);
        cardDark.style.opacity = String(easeOutExp(clamp(c1U / 0.42, 0, 1)));
        cardDark.style.transform = reducedMotion
          ? ""
          : `perspective(1150px) translate3d(${(viewW * 0.18 * (1 - c1E)).toFixed(1)}px, ${(14 * (1 - c1E)).toFixed(1)}px, ${(70 * (1 - clamp(c1U, 0, 1))).toFixed(1)}px) rotateY(${(14 * (1 - c1E)).toFixed(2)}deg)`;
        setBlurGroup(pickerBlurGroups[2], c1Vel * 16.5, "x");

        const c2U = clamp((elapsed - (MENU_START_MS + 88)) / (MENU_IN_MS * 0.95), 0, 1);
        const c2Fn = (t) => cubicBezierY(t, 0.20, 1.11, 0.36, 1.0);
        const c2E = c2Fn(c2U);
        const c2Vel = reducedMotion ? 0 : clamp(menuVel * 0.60 + curveVel(c2Fn, c2U, 0.02, 4.64) * 0.48, 0, 1);
        cardLovers.style.opacity = String(easeOutExp(clamp(c2U / 0.42, 0, 1)));
        cardLovers.style.transform = reducedMotion
          ? ""
          : `perspective(1150px) translate3d(${(viewW * 0.24 * (1 - c2E)).toFixed(1)}px, ${(20 * (1 - c2E)).toFixed(1)}px, ${(110 * (1 - clamp(c2U, 0, 1))).toFixed(1)}px) rotateY(${(18 * (1 - c2E)).toFixed(2)}deg)`;
        setBlurGroup(pickerBlurGroups[1], c2Vel * 16.5, "x");

        songMenu.style.pointerEvents = "none";
        songMenu.inert = true;
        songMenu.setAttribute("aria-hidden", "true");
      } else if (menuSettled) {
        songMenu.classList.add("is-visible");
        delete songMenu.dataset.transitioning;
        songMenu.style.opacity = "1";
        songMenu.style.transform = "translate3d(0, 0, 0)";
        songMenu.style.willChange = "";
        clearPickerBlurs();
        resetMenuParts();
        songMenu.style.pointerEvents = "auto";
        songMenu.inert = false;
        songMenu.setAttribute("aria-hidden", "false");
      }
    }

    function computeMenuUpPose(elapsedMs) {
      if (reducedMotion) {
        const u = clamp(elapsedMs / MENU_EXIT_MS, 0, 1);
        const e = easeInOut(u);
        return {
          exitY: -viewH * 0.14 * e,
          exitZ: -40 * e,
          pitch: 0,
          stretchY: 1,
          pinchX: 1,
          scale: 1 - 0.03 * e,
          opacity: 1 - e,
          velY: 0,
        };
      }

      if (elapsedMs < MENU_ANTICIP_MS) {
        const a = clamp(elapsedMs / MENU_ANTICIP_MS, 0, 1);
        const ae = easeOutExp(a);
        const settle = Math.sin(a * Math.PI);
        return {
          exitY: viewH * 0.042 * ae,
          exitZ: -40 * ae,
          pitch: -6.5 * ae,
          stretchY: 1.0 - 0.035 * settle,
          pinchX: 1.0 + 0.015 * settle,
          scale: 1.0 - 0.02 * ae,
          opacity: 1.0,
          velY: 0.05 * settle,
        };
      }

      const u = clamp((elapsedMs - MENU_ANTICIP_MS) / MENU_EXIT_MS, 0, 1);
      // Fast explosive vertical whip accelerating skyward off the top of the screen
      const p = cubicBezierY(u, 0.56, 0.0, 0.86, 0.42);
      const du = 0.02;
      const pPrev = cubicBezierY(clamp(u - du, 0, 1), 0.56, 0.0, 0.86, 0.42);
      const pNext = cubicBezierY(clamp(u + du, 0, 1), 0.56, 0.0, 0.86, 0.42);
      const rawSlope = (pNext - pPrev) / (2 * du);
      const velBell = Math.sin(clamp(u * 1.08, 0, 1) * Math.PI);
      const velY = clamp(rawSlope * 0.42 * 0.65 + velBell * 0.62, 0, 1);

      const startY = viewH * 0.042;
      const endY = -viewH * 1.26;
      const exitY = startY + (endY - startY) * p;
      const exitZ = -40 * (1 - u) + Math.sin(clamp(u * 1.25, 0, 1) * Math.PI) * 140 - 220 * p;
      const pitch = -6.5 + 52 * cubicBezierY(u, 0.42, 0.0, 0.78, 0.72);
      const stretchY = 1 + 0.16 * velY;
      const pinchX = 1 - 0.04 * velY;
      const scale = 0.98 + 0.06 * Math.sin(u * Math.PI) - 0.08 * p;
      const opacity = 1 - smoothstep(0.60, 0.96, u);
      return { exitY, exitZ, pitch, stretchY, pinchX, scale, opacity, velY };
    }

    function applySongSelectFrame(elapsed, bloomTime) {
      ensureOverlays();
      const flowerTotalMs = MENU_ANTICIP_MS + MENU_EXIT_MS;
      const flowerExitDone = elapsed >= flowerTotalMs;
      const pageRaw = clamp((elapsed - PAGE_START_MS) / PAGE_IN_MS, 0, 1);
      const pageEase = easeOutExp(pageRaw);
      const pageSlope = reducedMotion ? 0 : curveVel(easeOutExp, pageRaw, 0.012, 4.95) * smoothstep(0.0, 0.04, pageRaw);
      const pageSettledNow = elapsed >= SONG_SELECT_TOTAL_MS;

      // Flower physically anticipates with a gentle dip, then WHIPS UP solid off the top of the screen!
      let flowerY = 0;
      let flowerScaleX = 1;
      let flowerScaleY = 1;
      let flowerPitch = 0;
      let flowerOpacity = 1;
      let flowerVelY = 0;
      if (!flowerExitDone) {
        if (reducedMotion) {
          const ru = clamp(elapsed / flowerTotalMs, 0, 1);
          const re = easeInOut(ru);
          flowerY = -viewH * 0.24 * re;
          flowerOpacity = 1 - re;
        } else if (elapsed < MENU_ANTICIP_MS) {
          const a = clamp(elapsed / MENU_ANTICIP_MS, 0, 1);
          const ae = easeOutExp(a);
          const dip = Math.sin(a * Math.PI);
          flowerY = viewH * 0.026 * ae;
          flowerScaleX = 1 + 0.018 * dip;
          flowerScaleY = 1 - 0.028 * dip;
          flowerPitch = -4.5 * ae;
        } else {
          const fu = clamp((elapsed - MENU_ANTICIP_MS) / MENU_EXIT_MS, 0, 1);
          const fp = easeWhip(fu);
          flowerVelY = curveVel(easeWhip, fu, 0.018, 3.35) * smoothstep(0.0, 0.04, fu);
          const startY = viewH * 0.026;
          const endY = -viewH * 1.24;
          flowerY = startY + (endY - startY) * fp;
          flowerPitch = -4.5 + 22 * fp;
          flowerScaleX = 1 - 0.045 * flowerVelY;
          flowerScaleY = 1 + 0.14 * flowerVelY;
          // Stay completely SOLID across the viewport; feather out only as stems clear the top edge!
          flowerOpacity = 1 - smoothstep(0.76, 0.99, fu);
        }
      } else {
        flowerOpacity = 0;
      }

      // Matching UPWARD ambient smoke parallax & starlight warp-streaks (0.000px jump at settle!)
      const baseAmbientX = reducedMotion ? 0 : -viewW * 0.231;
      const baseMoteX = reducedMotion ? 0 : -viewW * 2.40;
      const travelEase = easeInOut(clamp(elapsed / SONG_SELECT_TOTAL_MS, 0, 1));
      const ambientPanY = reducedMotion ? 0 : -viewH * 0.26 * travelEase;
      const motePanY = reducedMotion ? 0 : -viewH * 1.95 * travelEase;
      const moteVelY = reducedMotion ? 0 : clamp(flowerVelY * 0.92 + pageSlope * 0.56, 0, 1);
      const flash = reducedMotion ? 0 : Math.sin(clamp((elapsed - 160) / 560, 0, 1) * Math.PI);
      const smokeDim = 0.58 + 0.42 * pageEase;

      // Negative velY matches upward whip-pan so crisp pinpoint heads lead UP and tails trail DOWN!
      transStateBuf.vel = 0;
      transStateBuf.velX = 0;
      transStateBuf.velY = -moteVelY;
      transStateBuf.sep = 0;
      transStateBuf.ambientPan = baseAmbientX;
      transStateBuf.ambientPanY = ambientPanY;
      transStateBuf.motePan = baseMoteX;
      transStateBuf.motePanY = motePanY;
      transStateBuf.streakBoost = reducedMotion ? 1 : 1.38;
      transStateBuf.flash = flash;
      transStateBuf.smokeDim = smokeDim;
      transStateBuf.smokeIn = 1;

      renderAt(bloomTime, false, transStateBuf);

      songMenu.style.display = "none";
      songMenu.style.opacity = "0";
      songMenu.style.willChange = "";
      songMenu.style.pointerEvents = "none";
      songMenu.inert = true;
      songMenu.setAttribute("aria-hidden", "true");
      delete songMenu.dataset.transitioning;
      setBlurFilter(songMenu, mbMenuUpBlur, 0, "y");
      if (!menuPaused) {
        resetMenuParts();
        if (menuVignette) menuVignette.style.opacity = "";
        menuPaused = true;
      }

      // Luminous horizontal neon-rose light sweep travelling bottom-to-top in sync with the upward flower whip!
      if (!reducedMotion && elapsed > 180 && elapsed < 1380) {
        const sw = clamp((elapsed - 180) / 1180, 0, 1);
        const swE = cubicBezierY(sw, 0.36, 0.0, 0.24, 1.0);
        const swY = viewH * (1.28 - 2.56 * swE);
        const swAlpha = Math.sin(sw * Math.PI) * 0.72;
        transitionSweepV.style.display = "block";
        transitionSweepV.style.transform = `translate3d(0, ${swY.toFixed(1)}px, 0) scaleY(${(1 + moteVelY * 0.65).toFixed(3)})`;
        transitionSweepV.style.opacity = String(swAlpha);
      } else if (transitionSweepV.style.display !== "none") {
        transitionSweepV.style.opacity = "0";
        transitionSweepV.style.display = "none";
      }

      // Smoothly clear overlay darkening well before final settle frame.
      transitionOverlay.style.opacity = String(clamp(0.26 * (1 - smoothstep(0.0, 0.72, pageRaw)) + 0.14 * flash * (1 - pageEase * 0.6), 0, 0.36));

      // Apply flower upward whip + clear canvas GPU layer AS SOON as it exits top (never on final cake settle frame!)
      if (!flowerExitDone) {
        canvas.style.opacity = String(flowerOpacity);
        canvas.style.transform = `translate3d(0, ${flowerY.toFixed(1)}px, 0) rotateX(${flowerPitch.toFixed(2)}deg) scale3d(${flowerScaleX.toFixed(3)}, ${flowerScaleY.toFixed(3)}, 1)`;
        setBlurFilter(canvas, mbFlowerBlur, reducedMotion ? 0 : flowerVelY * 18.0, "y");
      } else if (canvas.style.display !== "none") {
        canvas.style.display = "none";
        canvas.style.opacity = "0";
        canvas.style.willChange = "";
        setBlurFilter(canvas, mbFlowerBlur, 0, "y");
      }

      // Cake page rises smoothly FROM BELOW right behind the departing flower!
      if (pageRaw > 0.002 && !pageSettledNow) {
        const py = reducedMotion ? viewH * 0.08 * (1 - pageEase) : viewH * 0.68 * (1 - pageEase);
        const pz = reducedMotion ? 0 : -120 * (1 - pageEase);
        const ppitch = reducedMotion ? 0 : 12 * (1 - pageEase);
        const pscale = reducedMotion ? 0.98 + 0.02 * pageEase : 0.92 + 0.08 * pageEase;
        // Rise solid quickly (no slow ghostly half-fade!)
        const cakeFade = reducedMotion ? pageEase : easeOutExp(clamp(pageRaw / 0.36, 0, 1));
        const moteFade = 1 - smoothstep(0.10, 0.78, pageRaw);
        const pageBlurAmt = reducedMotion ? 0 : (pageSlope > 0.03 ? pageSlope * 14.5 : 0);

        songPage.style.opacity = "1";
        songPage.style.transform = `translate3d(0, ${py.toFixed(1)}px, ${pz.toFixed(1)}px) rotateX(${ppitch.toFixed(2)}deg) scale(${pscale.toFixed(3)})`;
        cakeScene.style.opacity = String(cakeFade);
        moteCanvas.style.opacity = String(moteFade);
        // Clear SVG blur cleanly mid-transition once velocity drops so zero filter teardown happens at settle!
        setBlurFilter(songPage, mbPageBlur, pageBlurAmt, "y");
        if (cakeTitle) cakeTitle.classList.toggle("is-revealed", pageRaw >= 0.72);
        if (cakeWish) cakeWish.classList.toggle("is-revealed", pageRaw >= 0.78);
        if (cakeLetter) cakeLetter.classList.toggle("is-revealed", pageRaw >= 0.78);
        cakeStickers.forEach((el) => el.classList.toggle("is-revealed", pageRaw >= 0.78));
        if (cakePolaroid) cakePolaroid.classList.toggle("is-revealed", pageRaw >= 0.78);
        if (cakeLyrics) cakeLyrics.classList.toggle("is-revealed", pageRaw >= 0.78);
        if (vinylPlayer) vinylPlayer.classList.toggle("is-visible", pageRaw >= 0.72);
        songPage.inert = true;
        songPage.setAttribute("aria-hidden", "true");
      } else if (pageSettledNow) {
        // Lightweight final frame: blur filters & canvas are ALREADY torn down; defer focus & willChange cleanup by 1 rAF!
        setBlurFilter(songPage, mbPageBlur, 0, "y");
        songPage.style.opacity = "1";
        songPage.style.transform = "translate3d(0, 0, 0)";
        cakeScene.style.opacity = "1";
        moteCanvas.style.opacity = "0";
        transitionOverlay.style.opacity = "0";
        if (cakeTitle) cakeTitle.classList.add("is-revealed");
        if (cakeWish) cakeWish.classList.add("is-revealed");
        if (cakeLetter) cakeLetter.classList.add("is-revealed");
        cakeStickers.forEach((el) => el.classList.add("is-revealed"));
        if (cakePolaroid) cakePolaroid.classList.add("is-revealed");
        if (cakeLyrics) cakeLyrics.classList.add("is-revealed");
        if (vinylPlayer) vinylPlayer.classList.add("is-visible");
        songPage.inert = false;
        songPage.setAttribute("aria-hidden", "false");
        requestAnimationFrame(() => {
          if (!songSelectSettled) return;
          songPage.style.willChange = "";
          vinylPlayPause.focus({ preventScroll: true });
        });
      }
    }

    function beginSongSelect(songId) {
      if (pickerExitStart !== null || songSelectStart !== null || songSelectSettled || inspectFrozen) return;
      ensureOverlays();
      selectedSongId = songId || "lovers";
      for (const card of songMenu.querySelectorAll(".song-card[data-song]")) {
        card.dataset.selected = String(card.dataset.song === selectedSongId);
      }
      playSelectedSong(selectedSongId);
      setVinylCover(selectedSongId);
      songMenu.style.willChange = "transform, opacity";
      songMenu.dataset.transitioning = "true";
      songMenu.style.pointerEvents = "none";
      songMenu.inert = true;
      songMenu.setAttribute("aria-hidden", "true");
      transitionSweep.style.display = reducedMotion ? "none" : "block";
      transitionSweep.style.opacity = "0";
      transitionSweepV.style.display = "none";
      pickerExitStart = performance.now();
      startTime = pickerExitStart + PICKER_EXIT_MS - PICKER_BLOOM_HANDOFF_MS;
      flowerPaused = true;
    }

    function applyPickerExitFrame(elapsed) {
      const travelRaw = clamp((elapsed - PICKER_ANTICIP_MS) / (PICKER_EXIT_MS - PICKER_ANTICIP_MS), 0, 1);
      const move = easeWhip(travelRaw);
      const anticipation = PICKER_ANTICIP_MS ? Math.sin(Math.PI * clamp(elapsed / PICKER_ANTICIP_MS, 0, 1)) : 0;
      const arc = Math.sin(Math.PI * move);
      const x = viewW * 1.08 * move;
      const yaw = reducedMotion ? 0 : 15 * move;
      const scale = reducedMotion ? 1 : 1 - 0.038 * move;
      const opacity = 1 - smoothstep(0.76, 1, travelRaw);
      songMenu.style.opacity = String(opacity);
      if (menuVignette) menuVignette.style.opacity = String(1 - smoothstep(0.08, 0.42, travelRaw));

      // True analytical whip velocity drives both directional Gaussian blur and starlight streaks!
      const streak = reducedMotion ? 0 : curveVel(easeWhip, travelRaw, 0.018, 3.35) * smoothstep(0.0, 0.03, travelRaw);
      const headVel = reducedMotion ? 0 : clamp(streak * 0.96 + anticipation * 0.14, 0, 1);
      let loversVel = streak;
      let darkVel = streak;

      if (menuHeader) {
        menuHeader.style.opacity = String(1 - smoothstep(0.32, 0.86, travelRaw));
        menuHeader.style.transform = `translate3d(${(-viewW * 0.028 * move - 5 * anticipation).toFixed(1)}px, ${(-18 * move - 3 * anticipation).toFixed(1)}px, 0) scale(${(1 - 0.018 * move).toFixed(3)})`;
      }
      for (const card of [cardLovers, cardDark]) {
        const isSelected = card.dataset.song === selectedSongId;
        const local = clamp((travelRaw - (isSelected ? 0.015 : 0.095)) / (isSelected ? 0.985 : 0.905), 0, 1);
        const cardMove = easeWhip(local);
        const cardFade = 1 - smoothstep(isSelected ? 0.72 : 0.24, 1, local);
        const cardY = (isSelected ? -10 : 14) * cardMove;
        const cardArc = Math.sin(Math.PI * cardMove) * viewH * 0.012;
        card.style.transform = `translate3d(${(viewW * 0.085 * cardMove - 3 * anticipation).toFixed(1)}px, ${(cardY - cardArc - 2 * anticipation).toFixed(1)}px, 0) scale(${(1 - 0.025 * cardMove).toFixed(3)})`;
        card.style.opacity = String(cardFade);
        const localVel = reducedMotion ? 0 : curveVel(easeWhip, local, 0.018, 3.35);
        const combinedVel = clamp(streak * 0.76 + localVel * 0.34, 0, 1);
        if (card === cardLovers) loversVel = combinedVel;
        else darkVel = combinedVel;
      }

      songMenu.style.transform = `translate3d(${(x - 8 * anticipation).toFixed(1)}px, ${(-viewH * 0.018 * arc - 5 * anticipation).toFixed(1)}px, 0) rotateY(${yaw.toFixed(2)}deg) skewX(${(-7.5 * streak - 3.5 * anticipation).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      setBlurGroup(pickerBlurGroups[0], headVel * 16.5, "x");
      setBlurGroup(pickerBlurGroups[1], loversVel * 18.0, "x");
      setBlurGroup(pickerBlurGroups[2], darkVel * 18.0, "x");

      // Positive velX matches rightward whip-pan so starlight tails trail LEFT behind the motion!
      transStateBuf.vel = streak;
      transStateBuf.velX = streak;
      transStateBuf.velY = 0;
      transStateBuf.sep = 0;
      transStateBuf.ambientPan = 0;
      transStateBuf.ambientPanY = 0;
      transStateBuf.motePan = viewW * 1.55 * move;
      transStateBuf.motePanY = 0;
      transStateBuf.streakBoost = reducedMotion ? 1 : 1.55;
      transStateBuf.flash = streak * 0.65;
      transStateBuf.smokeDim = 1.0;
      transStateBuf.smokeIn = 1;
      transStateBuf.starGrow = reducedMotion ? 1 : 0;
      const bloomTime = (performance.now() - startTime) * 0.001 * SPEED;
      const bloomStarted = bloomTime >= 0;
      if (bloomStarted) {
        const handoffSeconds = PICKER_BLOOM_HANDOFF_MS * 0.001 * SPEED;
        const bloomEase = easeOutExp(clamp(bloomTime / handoffSeconds, 0, 1));
        canvas.style.display = "block";
        canvas.style.willChange = "transform, opacity";
        canvas.style.opacity = String(smoothstep(0, handoffSeconds, bloomTime));
        canvas.style.transform = `translate3d(0, ${(16 * (1 - bloomEase)).toFixed(1)}px, 0) scale(${(0.985 + 0.015 * bloomEase).toFixed(3)})`;
        setBlurFilter(canvas, mbFlowerBlur, reducedMotion ? 0 : 12 * (1 - bloomEase) * (1 - bloomEase), "y");
      }
      renderAt(Math.max(0, bloomTime), bloomStarted, transStateBuf);

      if (!reducedMotion && travelRaw > 0.06 && travelRaw < 0.96) {
        const sw = clamp((travelRaw - 0.06) / 0.90, 0, 1);
        const swE = cubicBezierY(sw, 0.36, 0.0, 0.24, 1.0);
        const swX = viewW * (-1.28 + 2.56 * swE);
        transitionSweep.style.transform = `translate3d(${swX.toFixed(1)}px, 0, 0) skewX(-16deg) scaleX(${(1 + streak * 0.78).toFixed(3)})`;
        transitionSweep.style.opacity = String(Math.min(0.92, streak * 1.15) * Math.sin(sw * Math.PI));
      } else {
        transitionSweep.style.opacity = "0";
      }
    }

    function beginCakeTransition(now) {
      ensureOverlays();
      if (songPage.contains(document.activeElement) || vinylPlayer?.contains(document.activeElement)) document.activeElement.blur();
      if (continueHint) continueHint.disabled = true;
      if (!cakeGif.getAttribute("src")) cakeGif.src = cakeGif.dataset.src;
      if (cakeTitle) cakeTitle.classList.remove("is-revealed");
      if (cakeWish) cakeWish.classList.remove("is-revealed");
      if (cakeLetter) cakeLetter.classList.remove("is-revealed", "is-open");
      if (letterModal) {
        letterModal.classList.remove("is-open");
        letterModal.setAttribute("aria-hidden", "true");
        letterModal.hidden = true;
      }
      cakeStickers.forEach((el) => el.classList.remove("is-revealed"));
      if (cakePolaroid) cakePolaroid.classList.remove("is-revealed");
      if (cakeLyrics) cakeLyrics.classList.remove("is-revealed");
      if (vinylPlayer) vinylPlayer.classList.remove("is-visible");
      songPage.classList.remove("is-blooming");
      songPage.dataset.phase = "cake";
      delete songPage.dataset.canContinue;
      moteCanvas.style.opacity = "1";
      cakeScene.style.opacity = "";
      cakeScene.style.transform = "translate3d(-50%, -50%, 0)";
      setBlurFilter(cakeScene, mbPageBlur, 0, "y");
      const startY = viewH * (reducedMotion ? 0.08 : 0.68);
      const startZ = reducedMotion ? 0 : -120;
      const startPitch = reducedMotion ? 0 : 12;
      const startScale = reducedMotion ? 0.98 : 0.92;
      canvas.style.willChange = "transform, opacity";
      songPage.style.willChange = "transform, opacity";
      songPage.style.opacity = "1";
      songPage.style.transform = `translate3d(0, ${startY}px, ${startZ}px) rotateX(${startPitch}deg) scale(${startScale})`;
      cakeScene.style.opacity = "0";
      songPage.inert = true;
      songPage.setAttribute("aria-hidden", "true");
      setBlurFilter(songPage, mbPageBlur, 0, "y");
      transitionSweep.style.display = "none";
      transitionSweepV.style.opacity = "0";
      transitionSweepV.style.display = reducedMotion ? "none" : "block";
      clearPickerBlurs();
      songSelectStart = now;
      songSelectSettled = false;
      menuPaused = false;
    }

    function requestCakeTransition() {
      const bloomTime = (performance.now() - startTime) * 0.001 * SPEED;
      if (!selectedSongId || pickerExitStart !== null || songSelectStart !== null || songSelectSettled || bloomTime < BLOOM_DONE) return;
      beginCakeTransition(performance.now());
    }

    window.__LILIES__ = {
      renderAt,
      isFlowerPaused() { return flowerPaused; },
      isMenuPaused() { return menuPaused; },
      isSongPageSettled() { return songSelectSettled; },
      getAudioReactiveState() { return { ...audioReactive, input: { ...audioBandReadings } }; },
      replay() { inspectFrozen = false; startTime = performance.now(); resetTransition(); startLoop(); },
      triggerTransition() { inspectFrozen = false; beginTransition(performance.now()); startLoop(); },
      selectSong(songId) {
        inspectFrozen = false;
        if (!transitionSettled) {
          applyTransitionFrame(TRANSITION_TOTAL_MS, BLOOM_DONE + 0.5);
          transitionSettled = true;
        }
        beginSongSelect(songId);
        startLoop();
      },
      renderTransitionAt(elapsedMs) {
        inspectFrozen = true;
        ensureOverlays();
        applyTransitionFrame(Math.max(0, elapsedMs), BLOOM_DONE + 0.5);
      },
      renderPickerExitAt(elapsedMs, songId = "lovers") {
        inspectFrozen = true;
        ensureOverlays();
        selectedSongId = songId;
        for (const card of songMenu.querySelectorAll(".song-card[data-song]")) {
          card.dataset.selected = String(card.dataset.song === selectedSongId);
        }
        songMenu.classList.add("is-visible", "is-open");
        songMenu.style.display = "";
        songMenu.dataset.transitioning = "true";
        transitionSweep.style.display = reducedMotion ? "none" : "block";
        startTime = performance.now() - Math.max(0, elapsedMs - (PICKER_EXIT_MS - PICKER_BLOOM_HANDOFF_MS));
        applyPickerExitFrame(Math.max(0, elapsedMs));
      },
      renderExitAt(elapsedMs, songId = "lovers") {
        inspectFrozen = true;
        ensureOverlays();
        applyTransitionFrame(TRANSITION_TOTAL_MS, BLOOM_DONE + 0.5);
        transitionSettled = true;
        selectedSongId = songId;
        setVinylCover(songId);
        songPage.dataset.song = songId;
        songPage.dataset.phase = "cake";
        songPage.classList.add("is-visible");
        songPage.style.display = "block";
        if (!cakeGif.getAttribute("src") && cakeGif.dataset.src) cakeGif.src = cakeGif.dataset.src;
        if (elapsedMs < MENU_ANTICIP_MS + MENU_EXIT_MS) {
          canvas.style.display = "block";
          canvas.style.opacity = "1";
          renderAt(BLOOM_DONE + 1.5, true);
        }
        menuPaused = false;
        applySongSelectFrame(Math.max(0, elapsedMs), BLOOM_DONE + 1.5);
      },
    };

    // Deterministic ?t=N mode (freezes on one reproducible frame for inspection!)
    if (seekParam !== null) {
      const simT = Math.max(0, parseFloat(seekParam) || 0);
      renderAt(simT);
      window.__ready = true;
      return;
    }

    // The picker opens first; the cake waits for a click after the fresh bloom completes.
    const SPEED = 0.8;
    window.addEventListener("keydown", (e) => {
      if (e.key === "r" || e.key === "R") { inspectFrozen = false; startTime = performance.now(); resetTransition(); startLoop(); }
    });
    document.querySelector(".stage").addEventListener("click", (event) => {
      // Keep controls usable without also advancing the scene through the stage handler.
      if (event.target.closest("button, a, [role=button], input, select, textarea")) return;
      requestCakeTransition();
    });
    // Wire both song cards (title/artist button + ASCII cover art canvas) to the reveal sequence.
    songMenu.querySelectorAll(".song-card[data-song]").forEach((card) => {
      const songId = card.dataset.song;
      const metaBtn = card.querySelector(".song-meta");
      const artCanvas = card.querySelector(".song-art");
      if (metaBtn) {
        metaBtn.addEventListener("click", () => beginSongSelect(songId));
      }
      if (artCanvas) {
        artCanvas.addEventListener("click", () => beginSongSelect(songId));
      }
    });
    if (continueHint) continueHint.addEventListener("click", requestCakeTransition);

    let loopActive = false;
    function startLoop() {
      if (loopActive) return;
      loopActive = true;
      requestAnimationFrame(loop);
    }

    function loop(ts) {
      if (inspectFrozen) {
        requestAnimationFrame(loop);
        return;
      }
      if (document.hidden) {
        requestAnimationFrame(loop);
        return;
      }
      const bloomTime = (ts - startTime) * 0.001 * SPEED;
      if (pickerExitStart !== null) {
        const elapsed = ts - pickerExitStart;
        if (elapsed < PICKER_EXIT_MS) {
          applyPickerExitFrame(elapsed);
        } else {
          applyPickerExitFrame(PICKER_EXIT_MS);
          // Keep the stars at their right-shifted exit positions when the pan state clears.
          const finalStarPan = transStateBuf.motePan / Math.max(1, viewW);
          for (const mote of motes) mote.nx0 += finalStarPan * mote.depth;
          pickerExitStart = null;
          starGrowStart = reducedMotion ? null : ts;
          transStateBuf.starGrow = null;
          songMenu.style.display = "none";
          songMenu.style.willChange = "";
          clearPickerBlurs();
          delete songMenu.dataset.transitioning;
          resetMenuParts();
          if (menuVignette) menuVignette.style.opacity = "";
          menuPaused = false;
          songPage.dataset.song = selectedSongId;
          songPage.dataset.phase = "bloom";
          songPage.classList.add("is-visible", "is-blooming");
          songPage.style.display = "block";
          songPage.style.opacity = "1";
          songPage.style.transform = "translate3d(0, 0, 0)";
          songPage.inert = false;
          songPage.setAttribute("aria-hidden", "false");
          if (vinylPlayer) vinylPlayer.classList.add("is-visible");
          vinylPlayPause.focus({ preventScroll: true });
          cakeScene.style.opacity = "0";
          moteCanvas.style.opacity = "1";
          cakeScene.style.transform = "translate3d(-50%, -50%, 0)";
          setBlurFilter(cakeScene, mbPageBlur, 0, "y");
          transitionSweep.style.opacity = "0";
          transitionSweep.style.display = "none";
          canvas.style.display = "block";
          canvas.style.transform = "translate3d(0, 0, 0)";
          flowerPaused = false;
        }
      } else if (songSelectStart !== null) {
        const elapsed = ts - songSelectStart;
        if (elapsed < SONG_SELECT_TOTAL_MS) {
          applySongSelectFrame(elapsed, bloomTime);
          lastAmbientFrame = ts;
        } else if (!songSelectSettled) {
          settledBloomTime = bloomTime;
          applySongSelectFrame(SONG_SELECT_TOTAL_MS, bloomTime);
          songSelectSettled = true;
          lastAmbientFrame = ts;
        } else if (ts - lastAmbientFrame >= AMBIENT_FRAME_MS) {
          settledBloomTime = bloomTime;
          transStateBuf.vel = 0;
          transStateBuf.velX = 0;
          transStateBuf.velY = 0;
          transStateBuf.sep = 0;
          transStateBuf.ambientPan = reducedMotion ? 0 : -viewW * 0.231;
          transStateBuf.ambientPanY = reducedMotion ? 0 : -viewH * 0.26;
          transStateBuf.motePan = reducedMotion ? 0 : -viewW * 2.40;
          transStateBuf.motePanY = reducedMotion ? 0 : -viewH * 1.95;
          transStateBuf.flash = 0;
          transStateBuf.smokeDim = 1.0;
          transStateBuf.smokeIn = 1;
          renderAt(bloomTime, false, transStateBuf);
          lastAmbientFrame = ts;
        }
      } else if (transitionStart !== null) {
        const elapsed = ts - transitionStart;
        if (elapsed < TRANSITION_TOTAL_MS) {
          applyTransitionFrame(elapsed, bloomTime);
          lastAmbientFrame = ts;
        } else if (!transitionSettled) {
          // Finalize transition: flower canvas & trails are hidden/paused (drawBouquet = false).
          settledBloomTime = bloomTime;
          applyTransitionFrame(TRANSITION_TOTAL_MS, bloomTime);
          transitionSettled = true;
          lastAmbientFrame = ts;
        } else if (ts - lastAmbientFrame >= AMBIENT_FRAME_MS) {
          // Keep background smoke & sparkles alive at full frame rate while flower code stays paused!
          settledBloomTime = bloomTime;
          transStateBuf.vel = 0;
          transStateBuf.velX = 0;
          transStateBuf.velY = 0;
          transStateBuf.sep = 0;
          transStateBuf.ambientPan = reducedMotion ? 0 : -viewW * 0.231;
          transStateBuf.ambientPanY = 0;
          transStateBuf.motePan = reducedMotion ? 0 : -viewW * 2.40;
          transStateBuf.motePanY = 0;
          transStateBuf.flash = 0;
          transStateBuf.smokeDim = 0.58;
          transStateBuf.smokeIn = 1;
          renderAt(bloomTime, false, transStateBuf);
          lastAmbientFrame = ts;
        }
      } else {
        let starGrowState = null;
        if (starGrowStart !== null) {
          const growU = clamp((ts - starGrowStart) / STAR_GROW_MS, 0, 1);
          const growEase = 1 - Math.pow(1 - growU, 3);
          transStateBuf.vel = 0;
          transStateBuf.velX = 0;
          transStateBuf.velY = 0;
          transStateBuf.sep = 0;
          transStateBuf.ambientPan = 0;
          transStateBuf.ambientPanY = 0;
          transStateBuf.motePan = 0;
          transStateBuf.motePanY = 0;
          transStateBuf.streakBoost = 1;
          transStateBuf.flash = 0;
          transStateBuf.smokeDim = 1;
          transStateBuf.smokeIn = 1;
          transStateBuf.starGrow = growEase;
          starGrowState = transStateBuf;
          if (growU >= 1) starGrowStart = null;
        } else {
          transStateBuf.starGrow = null;
        }
        if (!flowerPaused) {
          renderAt(bloomTime, true, starGrowState);
          const handoffSeconds = PICKER_BLOOM_HANDOFF_MS * 0.001 * SPEED;
          canvas.style.opacity = String(smoothstep(0, handoffSeconds, bloomTime));
          if (bloomTime >= handoffSeconds) {
            canvas.style.transform = "translate3d(0, 0, 0)";
            canvas.style.willChange = "";
            setBlurFilter(canvas, mbFlowerBlur, 0, "y");
          }
          lastAmbientFrame = ts;
        } else if (ts - lastAmbientFrame >= AMBIENT_FRAME_MS) {
          renderAt(bloomTime, false, starGrowState);
          lastAmbientFrame = ts;
        }
        if (selectedSongId && bloomTime >= BLOOM_DONE && songPage.dataset.canContinue !== "true") {
          songPage.dataset.canContinue = "true";
          if (continueHint) continueHint.disabled = false;
        }
      }
      requestAnimationFrame(loop);
    }

    if (selectedSongId) setVinylCover(selectedSongId);
    if (earlySongMenu) earlySongMenu.removeEventListener("click", earlyClickHandler, true);
    earlyLoopActive = false;
    window.__ready = true;
    startLoop();
    if (pendingSongClick) {
      const buffered = pendingSongClick;
      pendingSongClick = null;
      beginSongSelect(buffered);
    }
  }

  // Let the already-visible picker title paint before the one-time scene build.
  requestAnimationFrame(() => requestAnimationFrame(init));
})();
