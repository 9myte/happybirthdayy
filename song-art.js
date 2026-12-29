(function () {
  "use strict";

  // High-speed sparse bitmap-atlas ASCII renderer for both cover arts.
  // Uses the same glyph buckets, palette shaping, breathing, pulse, grain, and
  // phosphor glow as idrk/app.js, blitted directly into a Uint32Array ImageData
  // buffer instead of thousands of per-frame Canvas fillText() calls.
  const DURATION = 20;
  const TAU = Math.PI * 2;
  const BREATHS = 4;
  const GRAIN_FRAMES = 24;
  const MAX_SRC_DIM = 480;
  const TARGET_FRAME_MS = 1000 / 30;
  const GLYPH_BUCKETS = [
    [" "],
    [".", ",", "'", "`"],
    [":", ";", "-", "~"],
    ["+", "=", "!", "i", "l"],
    ["c", "r", "v", "n", "u", "z", "x"],
    ["s", "t", "f", "j", "o", "a", "e"],
    ["d", "b", "p", "q", "k", "h", "y"],
    ["w", "m", "2", "3", "5", "6", "9"],
    ["0", "4", "7", "8", "C", "S", "L"],
    ["U", "O", "G", "D", "X", "Z", "H"],
    ["R", "K", "E", "P", "A", "N", "#"],
  ];

  // Detect system endianness for packed 32-bit RGBA writes
  const IS_LE = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;

  // Precomputed pow(x / (1 + x * 0.24), 0.64) LUT (zero Math.pow in hot loop)
  const POW_LUT_SIZE = 512;
  const POW_LUT_MAX = 4.0;
  const POW_LUT = new Float32Array(POW_LUT_SIZE);
  for (let i = 0; i < POW_LUT_SIZE; i++) {
    const x = (i / (POW_LUT_SIZE - 1)) * POW_LUT_MAX;
    POW_LUT[i] = Math.pow(x / (1 + x * 0.24), 0.64);
  }
  const POW_LUT_SCALE = (POW_LUT_SIZE - 1) / POW_LUT_MAX;

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Pre-bake sparse alpha masks for every glyph in GLYPH_BUCKETS at exact supersampled cell size
  function buildGlyphAtlas(cellW, cellH, canvasW) {
    const gw = Math.max(4, Math.ceil(cellW));
    const gh = Math.max(4, Math.ceil(cellH));
    const fontSize = Math.max(6, Math.min(cellH * 0.98, cellW * 1.52));
    const tmp = document.createElement("canvas");
    tmp.width = gw;
    tmp.height = gh;
    const g = tmp.getContext("2d", { willReadFrequently: true });
    g.font = `400 ${fontSize.toFixed(2)}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#ffffff";

    const cache = new Map();
    const bucketMasks = GLYPH_BUCKETS.map((bucket) =>
      bucket.map((ch) => {
        if (ch === " ") return null;
        if (cache.has(ch)) return cache.get(ch);
        g.clearRect(0, 0, gw, gh);
        g.fillText(ch, gw * 0.5, gh * 0.5);
        const data = g.getImageData(0, 0, gw, gh).data;
        const offList = [];
        const alpList = [];
        for (let y = 0; y < gh; y++) {
          const rowOff = y * canvasW;
          for (let x = 0; x < gw; x++) {
            const rawA = data[(y * gw + x) * 4 + 3];
            if (rawA < 14) continue;
            const a = rawA * 1.18;
            offList.push(rowOff + x);
            alpList.push(a > 255 ? 255 : a | 0);
          }
        }
        const mask = {
          offsets: Int32Array.from(offList),
          alphas: Uint8Array.from(alpList),
        };
        cache.set(ch, mask);
        return mask;
      })
    );
    return { bucketMasks, gw, gh };
  }

  const menuEl = document.querySelector(".song-menu");
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const sampleOut = new Float32Array(5);
  let wasTransitioning = false;
  let resumeAfterMs = 0;
  let fpsCount = 0;
  let fpsWindowStart = performance.now();
  window.__SONG_ART_FPS__ = 0;

  const items = Array.from(document.querySelectorAll(".song-art")).map((canvas) => {
    const textCanvas = document.createElement("canvas");
    const glowCanvas = document.createElement("canvas");
    return {
      canvas,
      ctx: canvas.getContext("2d"),
      image: new Image(),
      cols: Number(canvas.dataset.density) || 120,
      anchor: canvas.dataset.anchor || "center",
      breathAmount: Number(canvas.dataset.breath) || 1,
      pulseAmount: Number(canvas.dataset.pulse) || 1,
      glowAmount: Number(canvas.dataset.glow) || 0,
      gain: Number(canvas.dataset.brightness) || 1,
      srcCanvas: document.createElement("canvas"),
      textCanvas,
      textCtx: textCanvas.getContext("2d"),
      glowCanvas,
      glowCtx: glowCanvas.getContext("2d"),
      imgData: null,
      buf32: null,
      atlas: null,
      rowMinCol: null,
      rowMaxCol: null,
      cellX: null,
      cellY: null,
      srcR: null,
      srcG: null,
      srcB: null,
      pinkMask: null,
      blueMask: null,
      grain: null,
      rows: 0,
      canvasW: 0,
      canvasH: 0,
      srcW: 0,
      srcH: 0,
      cropX0: 0,
      cropY0: 0,
      cropW: 1,
      cropH: 1,
      srcAspect: 1,
      lastWidth: 0,
      lastHeight: 0,
      lastDpr: 1,
      lastRenderMs: 0,
      reducedMotionRendered: false,
      ready: false,
    };
  });

  function prepareSource(item) {
    const image = item.image;
    const iw = image.naturalWidth;
    const ih = image.naturalHeight;
    const scale = Math.min(1, MAX_SRC_DIM / Math.max(iw, ih, 1));
    const width = Math.max(16, Math.round(iw * scale));
    const height = Math.max(16, Math.round(ih * scale));
    const source = item.srcCanvas;
    source.width = width;
    source.height = height;
    const sourceCtx = source.getContext("2d", { willReadFrequently: true });
    sourceCtx.fillStyle = "#000";
    sourceCtx.fillRect(0, 0, width, height);
    sourceCtx.drawImage(image, 0, 0, width, height);

    const pixels = sourceCtx.getImageData(0, 0, width, height).data;
    const count = width * height;
    item.srcW = width;
    item.srcH = height;
    item.srcR = new Float32Array(count);
    item.srcG = new Float32Array(count);
    item.srcB = new Float32Array(count);
    item.pinkMask = new Float32Array(count);
    item.blueMask = new Float32Array(count);
    let minX = width, maxX = -1, minY = height, maxY = -1;
    for (let i = 0; i < count; i++) {
      const p = i * 4;
      const r = pixels[p] / 255;
      const g = pixels[p + 1] / 255;
      const b = pixels[p + 2] / 255;
      item.srcR[i] = r;
      item.srcG[i] = g;
      item.srcB[i] = b;
      item.pinkMask[i] = Math.max(0, Math.min(1, (r - b) * 3));
      item.blueMask[i] = Math.max(0, Math.min(1, (b - r) * 3));
      if (0.299 * r + 0.587 * g + 0.114 * b > 0.04) {
        const x = i % width;
        const y = (i / width) | 0;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    if (maxX > minX && maxY > minY) {
      item.cropX0 = minX / Math.max(1, width - 1);
      item.cropY0 = minY / Math.max(1, height - 1);
      item.cropW = Math.max(0.05, (maxX - minX) / Math.max(1, width - 1));
      item.cropH = Math.max(0.05, (maxY - minY) / Math.max(1, height - 1));
      item.srcAspect = (item.cropW * width) / (item.cropH * height);
    } else {
      item.cropX0 = 0;
      item.cropY0 = 0;
      item.cropW = 1;
      item.cropH = 1;
      item.srcAspect = width / height;
    }
    item.ready = true;
    // Yield one frame before the first heavy ASCII blit so decode+render never merge into a long task.
    requestAnimationFrame(() => {
      render(item, performance.now());
      item.canvas.closest(".song-card")?.setAttribute("data-art-ready", "true");
    });
  }

  function sample(item, fx, fy, out) {
    const sw = item.srcW;
    const sh = item.srcH;
    const x = fx <= 0 ? 0 : fx >= 1 ? sw - 1.001 : fx * (sw - 1);
    const y = fy <= 0 ? 0 : fy >= 1 ? sh - 1.001 : fy * (sh - 1);
    const x0 = x | 0;
    const y0 = y | 0;
    const dx = x - x0;
    const dy = y - y0;
    const idx00 = y0 * sw + x0;
    const idx10 = idx00 + 1;
    const idx01 = idx00 + sw;
    const idx11 = idx01 + 1;
    const w00 = (1 - dx) * (1 - dy);
    const w10 = dx * (1 - dy);
    const w01 = (1 - dx) * dy;
    const w11 = dx * dy;
    out[0] = item.srcR[idx00] * w00 + item.srcR[idx10] * w10 + item.srcR[idx01] * w01 + item.srcR[idx11] * w11;
    out[1] = item.srcG[idx00] * w00 + item.srcG[idx10] * w10 + item.srcG[idx01] * w01 + item.srcG[idx11] * w11;
    out[2] = item.srcB[idx00] * w00 + item.srcB[idx10] * w10 + item.srcB[idx01] * w01 + item.srcB[idx11] * w11;
    out[3] = item.pinkMask[idx00] * w00 + item.pinkMask[idx10] * w10 + item.pinkMask[idx01] * w01 + item.pinkMask[idx11] * w11;
    out[4] = item.blueMask[idx00] * w00 + item.blueMask[idx10] * w10 + item.blueMask[idx01] * w01 + item.blueMask[idx11] * w11;
  }

  function resize(item, width, height, dpr) {
    const canvasW = Math.max(1, Math.round(width * dpr));
    const canvasH = Math.max(1, Math.round(height * dpr));
    if (item.canvasW === canvasW && item.canvasH === canvasH && item.atlas) return false;

    const { canvas, textCanvas, glowCanvas, textCtx } = item;
    canvas.width = canvasW;
    canvas.height = canvasH;
    textCanvas.width = canvasW;
    textCanvas.height = canvasH;
    glowCanvas.width = Math.max(64, Math.round(canvasW * 0.22));
    glowCanvas.height = Math.max(64, Math.round(canvasH * 0.22));
    item.canvasW = canvasW;
    item.canvasH = canvasH;
    item.lastWidth = width;
    item.lastHeight = height;
    item.lastDpr = dpr;

    const charAspect = 1.38;
    const cols = item.cols;
    const rows = Math.max(24, Math.round((cols * height) / (width * charAspect)));
    item.rows = rows;

    const isCorner = item.anchor === "bottom-right" || item.anchor === "bottom-left";
    const padX = isCorner ? 0 : Math.round(canvasW * 0.015);
    const padY = isCorner ? 0 : Math.round(canvasH * 0.02);
    const drawW = canvasW - padX * 2;
    const drawH = canvasH - padY * 2;
    const cellW = drawW / cols;
    const cellH = drawH / rows;

    // Pre-allocate pixel buffer & sparse glyph bitmap atlas
    item.imgData = textCtx.createImageData(canvasW, canvasH);
    item.buf32 = new Uint32Array(item.imgData.data.buffer);
    item.atlas = buildGlyphAtlas(cellW, cellH, canvasW);

    // Clamp cell origin inside canvas so sparse glyph writes never need per-pixel bounds checks!
    const maxOX = Math.max(0, canvasW - item.atlas.gw);
    const maxOY = Math.max(0, canvasH - item.atlas.gh);
    item.cellX = new Int32Array(cols);
    item.cellY = new Int32Array(rows);
    for (let c = 0; c < cols; c++) {
      const ox = (padX + c * cellW) | 0;
      item.cellX[c] = ox > maxOX ? maxOX : ox < 0 ? 0 : ox;
    }
    for (let r = 0; r < rows; r++) {
      const oy = (padY + r * cellH) | 0;
      item.cellY[r] = (oy > maxOY ? maxOY : oy < 0 ? 0 : oy) * canvasW;
    }

    const total = cols * rows;
    const rng = mulberry32(29);
    item.grain = new Float32Array(GRAIN_FRAMES * total);
    for (let i = 0; i < item.grain.length; i++) item.grain[i] = rng();
    item.rowMinCol = null;
    item.rowMaxCol = null;
    return true;
  }

  function buildRowSpans(item, spanX, spanY, isCorner, anchorRight) {
    const { cols, rows } = item;
    const minCol = new Int16Array(rows);
    const maxCol = new Int16Array(rows);
    const pad = 2;
    for (let row = 0; row < rows; row++) {
      let lo = cols;
      let hi = -1;
      const ny = isCorner
        ? 1 - ((rows - (row + 0.5)) / rows) * spanY
        : 0.5 + ((row + 0.5) / rows - 0.5) * spanY;
      if (ny >= 0 && ny <= 1) {
        const sy = item.cropY0 + ny * item.cropH;
        for (let col = 0; col < cols; col++) {
          const nx = anchorRight
            ? 1 - ((cols - (col + 0.5)) / cols) * spanX
            : isCorner
              ? ((col + 0.5) / cols) * spanX
              : 0.5 + ((col + 0.5) / cols - 0.5) * spanX;
          if (nx < 0 || nx > 1) continue;
          sample(item, item.cropX0 + nx * item.cropW, sy, sampleOut);
          const lum = 0.299 * sampleOut[0] + 0.587 * sampleOut[1] + 0.114 * sampleOut[2];
          if (lum * item.gain >= 0.015) {
            if (col < lo) lo = col;
            if (col > hi) hi = col;
          }
        }
      }
      if (hi >= lo) {
        minCol[row] = Math.max(0, lo - pad);
        maxCol[row] = Math.min(cols - 1, hi + pad);
      } else {
        minCol[row] = cols;
        maxCol[row] = -1;
      }
    }
    item.rowMinCol = minCol;
    item.rowMaxCol = maxCol;
  }

  function render(item, now) {
    if (!item.ready) return;
    const canvas = item.canvas;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width < 1 || height < 1) return;
    // Render at physical resolution, capped at 2x to avoid needless pixel work.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    resize(item, width, height, dpr);

    const { cols, rows, canvasW, canvasH, buf32, imgData, textCtx, ctx, glowCtx, cellX, cellY, cropX0, cropY0, cropW, cropH, gain, grain } = item;
    const { bucketMasks } = item.atlas;
    const frameAspect = width / height;
    let spanX = 1;
    let spanY = 1;
    if (frameAspect > item.srcAspect) spanX = frameAspect / item.srcAspect;
    else if (frameAspect < item.srcAspect) spanY = item.srcAspect / frameAspect;

    const isCorner = item.anchor === "bottom-right" || item.anchor === "bottom-left";
    const anchorRight = item.anchor === "bottom-right";
    if (!item.rowMinCol || item.rowMinCol.length !== rows) {
      buildRowSpans(item, spanX, spanY, isCorner, anchorRight);
    }

    const t = now * 0.001;
    const grainOffset = (Math.floor(t * 12) % GRAIN_FRAMES) * cols * rows;
    const breathWave = TAU * BREATHS * (t / DURATION);
    const br = 0.5 - 0.5 * Math.cos(breathWave);
    const invScale = 1 / (1 + 0.011 * br * item.breathAmount);
    const liftCorner = isCorner ? 0 : (3.5 / Math.max(1, item.srcH)) * br * item.breathAmount;
    const lp = 1 + 0.16 * item.pulseAmount * Math.sin(TAU * 2 * (t / DURATION));
    const lb = 1 + 0.16 * item.pulseAmount * Math.sin(TAU * 2 * (t / DURATION) + Math.PI);
    const pivotX = anchorRight ? 1 : isCorner ? 0 : 0.5;
    const pivotY = isCorner ? 1 : 0.5;
    const maxBucket = bucketMasks.length - 1;
    const rowMinCol = item.rowMinCol;
    const rowMaxCol = item.rowMaxCol;

    // Fast 0.04ms clear of the entire backing buffer
    buf32.fill(0);

    for (let row = 0; row < rows; row++) {
      const cStart = rowMinCol[row];
      const cEnd = rowMaxCol[row];
      if (cEnd < cStart) continue;

      const ny = isCorner
        ? 1 - ((rows - (row + 0.5)) / rows) * spanY
        : 0.5 + ((row + 0.5) / rows - 0.5) * spanY;
      if (ny < 0 || ny > 1) continue;
      const uy = pivotY + (ny - pivotY) * invScale + liftCorner;
      if (uy < 0 || uy > 1) continue;

      const sy = cropY0 + uy * cropH;
      const rowGrain = grainOffset + row * cols;
      const cy = cellY[row];

      for (let col = cStart; col <= cEnd; col++) {
        const nx = anchorRight
          ? 1 - ((cols - (col + 0.5)) / cols) * spanX
          : isCorner
            ? ((col + 0.5) / cols) * spanX
            : 0.5 + ((col + 0.5) / cols - 0.5) * spanX;
        if (nx < 0 || nx > 1) continue;
        const ux = pivotX + (nx - pivotX) * invScale;
        if (ux < 0 || ux > 1) continue;

        sample(item, cropX0 + ux * cropW, sy, sampleOut);

        const mult = 1 + (lp - 1) * sampleOut[3] + (lb - 1) * sampleOut[4];
        const redF = sampleOut[0] * mult * gain;
        const grnF = sampleOut[1] * mult * gain;
        const bluF = sampleOut[2] * mult * gain;
        const lumRaw = 0.299 * redF + 0.587 * grnF + 0.114 * bluF;
        if (lumRaw < 0.03) continue;

        const lutIdx = lumRaw >= POW_LUT_MAX ? POW_LUT_SIZE - 1 : (lumRaw * POW_LUT_SCALE) | 0;
        const lumBoost = POW_LUT[lutIdx];
        const gVal = grain[rowGrain + col];
        const lum = lumBoost + (gVal - 0.5) * 0.065;
        if (lum < 0.035) continue;

        const lumClamped = lum > 1 ? 1 : lum;
        const peak = redF > grnF ? (redF > bluF ? redF : bluF) : (grnF > bluF ? grnF : bluF);
        const targetPeak = 0.26 + lumBoost * 0.90;
        const colorScale = ((targetPeak > 1 ? 1 : targetPeak) / (peak > 0.001 ? peak : 0.001)) * 255;
        let r = (redF * colorScale + 0.5) | 0;
        let g = (grnF * colorScale + 0.5) | 0;
        let b = (bluF * colorScale + 0.5) | 0;
        if (r > 255) r = 255; else if (r < 0) r = 0;
        if (g > 255) g = 255; else if (g < 0) g = 0;
        if (b > 255) b = 255; else if (b < 0) b = 0;

        let bi = (lumClamped * maxBucket + 0.5) | 0;
        if (bi < 1) bi = 1; else if (bi > maxBucket) bi = maxBucket;
        const masks = bucketMasks[bi];
        const mask = masks[((gVal * masks.length) | 0) % masks.length];
        if (!mask) continue;

        const rgb = IS_LE ? (b << 16) | (g << 8) | r : (r << 24) | (g << 16) | (b << 8);
        const baseOff = cy + cellX[col];
        const offsets = mask.offsets;
        const alphas = mask.alphas;
        const len = offsets.length;
        for (let k = 0; k < len; k++) {
          const pIdx = baseOff + offsets[k];
          const a = alphas[k];
          if (IS_LE) {
            if (a > (buf32[pIdx] >>> 24)) {
              buf32[pIdx] = (a << 24) | rgb;
            }
          } else {
            if (a > (buf32[pIdx] & 0xff)) {
              buf32[pIdx] = rgb | a;
            }
          }
        }
      }
    }

    // Single GPU upload + zero-resampling blit + velvety downsampled phosphor glow
    textCtx.putImageData(imgData, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.drawImage(item.textCanvas, 0, 0);
    if (item.glowAmount > 0.01) {
      glowCtx.clearRect(0, 0, item.glowCanvas.width, item.glowCanvas.height);
      glowCtx.drawImage(item.textCanvas, 0, 0, item.glowCanvas.width, item.glowCanvas.height);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = item.glowAmount;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(item.glowCanvas, 0, 0, canvasW, canvasH);
      ctx.restore();
    }
    item.lastRenderMs = now;
  }

  let prepareQueue = Promise.resolve();
  for (const item of items) {
    const embeddedSource = window.SONG_ART_SOURCES?.[item.canvas.dataset.source];
    if (!embeddedSource) {
      item.canvas.setAttribute("aria-label", `Missing embedded ASCII source image: ${item.canvas.dataset.source}`);
      item.canvas.closest(".song-card")?.setAttribute("data-art-ready", "true");
      continue;
    }
    item.image.decoding = "async";
    item.image.addEventListener("load", () => {
      // Stagger image pixel processing across frames so two cards never merge into one long task.
      prepareQueue = prepareQueue.then(
        () => new Promise((resolve) => requestAnimationFrame(() => {
          prepareSource(item);
          resolve();
        }))
      );
    });
    item.image.addEventListener("error", () => {
      item.canvas.setAttribute("aria-label", `Could not load ASCII source image: ${item.canvas.dataset.source}`);
      item.canvas.closest(".song-card")?.setAttribute("data-art-ready", "true");
    });
    item.image.src = embeddedSource;
  }

  function loop(now) {
    if (document.hidden) {
      requestAnimationFrame(loop);
      return;
    }
    const transitioning = menuEl?.dataset.transitioning === "true";
    if (wasTransitioning && !transitioning) {
      resumeAfterMs = now + 16;
      fpsCount = 0;
      fpsWindowStart = now;
    }
    wasTransitioning = transitioning;

    const menuVisible = Number(menuEl?.style.opacity || 0) > 0;
    if (menuVisible && !transitioning && now >= resumeAfterMs) {
      let drewAny = false;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (!item.ready) continue;
        if (reduceMotion) {
          const desiredDpr = Math.min(window.devicePixelRatio || 1, 2);
          if (!item.reducedMotionRendered || item.lastWidth !== item.canvas.clientWidth || item.lastHeight !== item.canvas.clientHeight || item.lastDpr !== desiredDpr) {
            render(item, 0);
            item.reducedMotionRendered = true;
            drewAny = true;
          }
        } else if (now - item.lastRenderMs >= TARGET_FRAME_MS - 4) {
          render(item, now);
          drewAny = true;
        }
      }
      if (drewAny) {
        fpsCount++;
        const span = now - fpsWindowStart;
        if (span >= 1000) {
          window.__SONG_ART_FPS__ = Math.round((fpsCount * 1000) / span);
          fpsCount = 0;
          fpsWindowStart = now;
        }
      }
    }
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
