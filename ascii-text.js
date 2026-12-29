(function () {
  "use strict";

  // Standalone WebGL2 port of React Bits <ASCIIText /> (zero React/bundler dependency)
  const DEFAULT_CHARSET = " .'`^\",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
  const DEFAULT_FONT = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  const GLYPH_WIDTH = 40;
  const GLYPH_HEIGHT = 64;
  const TEXT_PX = 256;
  const RIPPLES = 4;

  const VERTEX = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

  const FRAGMENT = `#version 300 es
precision highp float;
#define RIPPLES ${RIPPLES}
uniform sampler2D uText;
uniform sampler2D uGlyphs;
uniform vec2 uSize;
uniform vec2 uCell;
uniform float uGlyphCount;
uniform float uTextAspect;
uniform float uPlaneHeight;
uniform vec2 uTilt;
uniform float uTime;
uniform float uWaves;
uniform float uWaveSpeed;
uniform float uChroma;
uniform float uBlocks;
uniform vec3 uColors[3];
uniform float uHue;
uniform vec2 uPointer;
uniform float uHover;
uniform float uScramble;
uniform vec4 uRipples[RIPPLES];
uniform float uIntro;
uniform float uLight;
uniform float uReady;
uniform float uGlyphBoost;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 hueRotate(vec3 color, float angle) {
  const vec3 axis = vec3(0.57735);
  float c = cos(angle);
  return color * c + cross(axis, color) * sin(angle) + axis * dot(axis, color) * (1.0 - c);
}

vec4 scene(vec2 pixel) {
  vec2 ndc = vec2(pixel.x / uSize.x * 2.0 - 1.0, 1.0 - pixel.y / uSize.y * 2.0);
  float tanHalf = 0.41421356;
  vec3 dir = normalize(vec3(ndc.x * tanHalf * uSize.x / uSize.y, ndc.y * tanHalf, -1.0));
  vec3 origin = vec3(0.0, 0.0, 30.0);
  float cx = cos(uTilt.x);
  float sx = sin(uTilt.x);
  float cy = cos(uTilt.y);
  float sy = sin(uTilt.y);
  mat3 rotation = mat3(1.0, 0.0, 0.0, 0.0, cx, sx, 0.0, -sx, cx) * mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 normal = rotation * vec3(0.0, 0.0, 1.0);
  float facing = dot(dir, normal);
  if (abs(facing) < 0.0001) return vec4(0.0);
  vec3 hit = origin + dir * (-dot(origin, normal) / facing);
  vec3 local = transpose(rotation) * hit;
  float planeHeight = 24.8528 * uPlaneHeight;
  float planeWidth = planeHeight * uTextAspect;
  float wave = 5.0 * sin(uTime * uWaveSpeed);
  local.x -= sin(wave + local.y) * 0.5 * uWaves;
  local.y -= cos(wave) * 0.15 * uWaves;
  local.xy /= 1.0 + sin(wave + local.x) * uWaves / 30.0;
  vec2 uv = vec2(local.x / planeWidth + 0.5, 0.5 - local.y / planeHeight);
  float t = sin(uTime);
  float red = texture(uText, uv + cos(t + uv.x) * 0.01 * uChroma).r;
  float green = texture(uText, uv + clamp(tan(uv.x - t * 0.5), -3.0, 3.0) * 0.01 * uChroma).g;
  float blue = texture(uText, uv - cos(t * 3.0 + uv.y) * 0.01 * uChroma).b;
  vec4 base = texture(uText, uv);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  return vec4(red, green, blue, base.a) * inside;
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 cell = floor(pixel / uCell);
  vec2 local = fract(pixel / uCell);
  vec2 center = (cell + 0.5) * uCell;
  float tick = floor(uTime * 18.0);

  float ring = 0.0;
  vec2 push = vec2(0.0);
  for (int i = 0; i < RIPPLES; i++) {
    vec4 ripple = uRipples[i];
    if (ripple.w <= 0.0) continue;
    float radius = ripple.z * max(uSize.x, uSize.y) * 0.75;
    float gap = abs(distance(center, ripple.xy) - radius);
    float band = max(uCell.y * 3.0, 24.0);
    float strength = (1.0 - smoothstep(0.0, 1.2, ripple.z)) * (1.0 - smoothstep(0.0, band, gap));
    ring = max(ring, strength);
    push += normalize(center - ripple.xy + 0.001) * strength * uCell.y * 1.5;
  }

  vec4 base = scene(center - push);
  float content = step(0.02, base.a);
  float gray = clamp(dot(base.rgb, vec3(0.3, 0.6, 0.1)), 0.0, 1.0);
  float index = content > 0.0 ? max(1.0, floor(gray * (uGlyphCount - 1.0) + 0.5)) : 0.0;
  float randomGlyph = 1.0 + floor(hash(cell * 1.7 + tick * 0.37) * (uGlyphCount - 1.0));

  float reach = uSize.y * 0.18 * (0.5 + uScramble);
  float scramble = uHover * uScramble * (1.0 - smoothstep(reach * 0.35, reach, distance(center, uPointer)));
  if (content > 0.0 && hash(cell + tick * 7.13) < scramble * 0.8) index = randomGlyph;
  if (hash(cell + tick * 3.1) < ring) index = randomGlyph;
  float decoding = step(hash(cell * 0.37 + 2.1), uIntro);
  if (content > 0.0 && decoding > 0.0) index = randomGlyph;

  float mask = texture(uGlyphs, vec2((index + local.x) / uGlyphCount, local.y)).a;
  float glyphAlpha = clamp(mask * uGlyphBoost, 0.0, 1.0) * max(content * (1.0 - decoding * 0.35), ring * 0.75);

  float spread = length((pixel - uSize * 0.5) / (uSize * 0.5)) * 0.7071;
  vec3 tint = mix(mix(uColors[0], uColors[1], smoothstep(0.0, 0.5, spread)), uColors[2], smoothstep(0.5, 1.0, spread));
  float blockAlpha = base.a * uBlocks * (1.0 - uIntro);
  vec3 under = base.rgb * blockAlpha;
  vec3 color = mix(under, abs(tint - under), glyphAlpha);
  float alpha = max(blockAlpha, glyphAlpha) * uReady;
  color = clamp(hueRotate(color, uHue), 0.0, 1.0) * uReady;
  if (uLight > 0.5) color = vec3(alpha) - color;
  fragColor = vec4(color, alpha);
}`;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function compile(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  function toRgb(color) {
    const value = String(color || "").trim();
    if (/^#[0-9a-fA-F]{6}$/.test(value)) {
      const hex = parseInt(value.slice(1), 16);
      return [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
    }
    if (/^#[0-9a-fA-F]{3}$/.test(value)) {
      return [parseInt(value[1] + value[1], 16) / 255, parseInt(value[2] + value[2], 16) / 255, parseInt(value[3] + value[3], 16) / 255];
    }
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return [1, 1, 1];
    ctx.fillStyle = "#ffffff";
    ctx.fillStyle = value;
    const norm = String(ctx.fillStyle);
    if (norm.startsWith("#")) {
      const hex = parseInt(norm.slice(1, 7), 16);
      return [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
    }
    const parts = norm.match(/[\d.]+/g)?.map(Number) ?? [255, 255, 255];
    return [parts[0] / 255, parts[1] / 255, parts[2] / 255];
  }

  function parseTextSegments(line) {
    const segs = [];
    const re = /\^([^^]+)\^/g;
    let last = 0, m;
    while ((m = re.exec(line))) {
      if (m.index > last) segs.push({ text: line.slice(last, m.index), sup: false });
      segs.push({ text: m[1], sup: true });
      last = m.index + m[0].length;
    }
    if (last < line.length || !segs.length) segs.push({ text: line.slice(last) || " ", sup: false });
    return segs;
  }

  function drawText(text, fontFamily, fontWeight, color) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const lines = String(text || " ").split("\n").map(parseTextSegments);
    const font = `${fontWeight} ${TEXT_PX}px ${fontFamily}`;
    const supPx = Math.round(TEXT_PX * 0.56);
    const supFont = `${fontWeight} ${supPx}px ${fontFamily}`;
    const lineH = TEXT_PX * 1.12;
    let maxW = TEXT_PX * 0.6;
    const lineWidths = lines.map((segs) => {
      let w = 0;
      for (const seg of segs) {
        ctx.font = seg.sup ? supFont : font;
        seg.w = ctx.measureText(seg.text).width;
        w += seg.w;
      }
      if (w > maxW) maxW = w;
      return w;
    });
    canvas.width = Math.ceil(maxW + TEXT_PX * 0.3);
    canvas.height = Math.ceil(lines.length * lineH + TEXT_PX * 0.24);
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const startY = canvas.height / 2 - ((lines.length - 1) * lineH) / 2;
    lines.forEach((segs, i) => {
      let x = (canvas.width - lineWidths[i]) / 2;
      const y = startY + i * lineH;
      for (const seg of segs) {
        ctx.font = seg.sup ? supFont : font;
        ctx.fillText(seg.text, x, seg.sup ? y - TEXT_PX * 0.24 : y);
        x += seg.w;
      }
    });
    return canvas;
  }

  function drawGlyphs(charset, fontFamily) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const chars = Array.from(charset);
    canvas.width = chars.length * GLYPH_WIDTH;
    canvas.height = GLYPH_HEIGHT;
    ctx.font = `500 ${GLYPH_HEIGHT * 0.74}px ${fontFamily}`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    chars.forEach((char, i) => {
      ctx.fillText(char, i * GLYPH_WIDTH + GLYPH_WIDTH / 2, GLYPH_HEIGHT / 2 + GLYPH_HEIGHT * 0.04);
    });
    return canvas;
  }

  function mountASCIIText(container, options = {}) {
    if (!container) return null;
    const text = options.text ?? container.dataset.text ?? "Pick a song";
    const charset = options.charset && Array.from(options.charset).length > 1 ? options.charset : DEFAULT_CHARSET;
    const fontFamily = options.fontFamily ?? DEFAULT_FONT;
    const fontWeight = options.fontWeight ?? 600;
    const textColor = options.textColor ?? "#fdf9f3";
    const palette = (options.colors?.length ? options.colors : ["#ec4899", "#ffffff", "#005aec"]).slice(0, 3);
    const settings = {
      cellSize: Math.max(3, options.asciiFontSize ?? 8),
      textScale: clamp(options.textScale ?? 1, 0.1, 3),
      blocks: clamp(options.blocks ?? 0, 0, 1),
      waves: Math.max(0, options.waves ?? 0.6),
      waveSpeed: Math.max(0, options.waveSpeed ?? 0.6),
      chroma: Math.max(0, options.chroma ?? 0.3),
      tilt: Math.max(0, options.tilt ?? 0.45),
      hueShift: clamp(options.hueShift ?? 0, 0, 2),
      scramble: clamp(options.scramble ?? 1, 0, 1),
      clickRipple: options.clickRipple ?? true,
      intro: options.intro ?? true,
      idle: options.idle ?? true,
      interactive: options.interactive ?? true,
      light: options.theme === "light",
      colors: [palette[0], palette[1] ?? palette[0], palette[2] ?? palette[1] ?? palette[0]],
    };

    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
    container.appendChild(canvas);

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    const parallelExt = gl ? gl.getExtension("KHR_parallel_shader_compile") : null;
    let program = null;
    let programLinked = false;
    let programFailed = false;
    let buffer = null;
    let textTexture = null;
    let glyphTexture = null;
    const uniforms = {};

    function finalizeProgram() {
      if (!gl || !program || programLinked || programFailed) return programLinked;
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        program = null;
        programFailed = true;
        return false;
      }
      programLinked = true;
      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      textTexture = gl.createTexture();
      glyphTexture = gl.createTexture();
      for (const name of [
        "uText", "uGlyphs", "uSize", "uCell", "uGlyphCount", "uTextAspect",
        "uPlaneHeight", "uTilt", "uTime", "uWaves", "uWaveSpeed", "uChroma",
        "uBlocks", "uColors", "uHue", "uPointer", "uHover", "uScramble",
        "uRipples", "uIntro", "uLight", "uReady", "uGlyphBoost",
      ]) {
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      return true;
    }

    if (gl) {
      const vertex = gl.createShader(gl.VERTEX_SHADER);
      const fragment = gl.createShader(gl.FRAGMENT_SHADER);
      if (vertex && fragment) {
        gl.shaderSource(vertex, VERTEX);
        gl.compileShader(vertex);
        gl.shaderSource(fragment, FRAGMENT);
        gl.compileShader(fragment);
        program = gl.createProgram();
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.bindAttribLocation(program, 0, "position");
        gl.linkProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
        if (!parallelExt) finalizeProgram();
      }
    }

    function showFallback() {
      canvas.remove();
      const fb = document.createElement("div");
      fb.textContent = text;
      fb.style.cssText = `position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:${fontFamily};font-weight:${fontWeight};font-size:${8 * settings.textScale}vw;color:${textColor};`;
      container.appendChild(fb);
    }

    if (!gl || !program) {
      showFallback();
      return null;
    }

    function upload(texture, source, smooth) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, smooth ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, smooth ? gl.LINEAR : gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    const menuEl = document.querySelector(".song-menu");
    const state = {
      ready: false,
      textAspect: 1,
      glyphCount: 1,
      time: 0,
      tiltX: 0,
      tiltY: 0,
      hue: 0,
      hover: 0,
      intro: 0,
      pointerX: 0,
      pointerY: 0,
      targetX: 0,
      targetY: 0,
      inside: false,
      ripples: [],
      introPlayed: false,
    };
    const rippleData = new Float32Array(RIPPLES * 4);
    const colorData = new Float32Array(9);
    colorData.set(settings.colors.flatMap(toRgb));

    let pendingTextures = true;
    function build() {
      if (!programLinked) return;
      pendingTextures = false;
      const textCanvas = drawText(text, fontFamily, fontWeight, textColor);
      const glyphCanvas = drawGlyphs(charset, fontFamily);
      if (!textCanvas || !glyphCanvas) return;
      upload(textTexture, textCanvas, false);
      upload(glyphTexture, glyphCanvas, true);
      state.textAspect = textCanvas.width / textCanvas.height;
      state.glyphCount = Array.from(charset).length;
      state.ready = true;
    }

    function applyResize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(container.clientWidth * dpr));
      const h = Math.max(1, Math.round(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    let raf = 0;
    let last = performance.now();
    let lastRender = 0;
    let resizePending = true;
    let hasRendered = false;

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (document.hidden) {
        last = now;
        return;
      }
      if (!programLinked) {
        if (programFailed) return;
        if (parallelExt && !gl.getProgramParameter(program, parallelExt.COMPLETION_STATUS_KHR)) {
          last = now;
          return;
        }
        if (!finalizeProgram()) {
          showFallback();
          return;
        }
        if (pendingTextures) build();
      }
      const menuVisible = options.isActive
        ? Boolean(options.isActive())
        : Number(menuEl?.style.opacity || 0) > 0;
      const transitioning = options.isActive
        ? false
        : menuEl?.dataset.transitioning === "true";
      if (!menuVisible || transitioning) {
        last = now;
        return;
      }
      if (now - lastRender < 1000 / 60) return;
      lastRender = now;
      if (settings.intro && !state.introPlayed && !reduce && !transitioning) {
        state.introPlayed = true;
        state.intro = 1;
      }
      const needsResize = resizePending;
      if (resizePending) {
        resizePending = false;
        applyResize();
      }
      if (reduce && hasRendered && !needsResize) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      state.time += reduce ? 0 : dt;
      const dpr = canvas.width / Math.max(1, container.clientWidth);

      let targetX = 0;
      let targetY = 0;
      if (!reduce && settings.interactive && state.inside) {
        targetX = state.targetY * 0.5 * settings.tilt;
        targetY = state.targetX * 0.5 * settings.tilt;
      } else if (settings.idle && !reduce) {
        targetX = Math.sin(state.time * 0.55) * 0.12 * settings.tilt;
        targetY = Math.sin(state.time * 0.4 + 1.3) * 0.2 * settings.tilt;
      }
      const follow = 1 - Math.exp(-dt / 0.3);
      state.tiltX += (targetX - state.tiltX) * follow;
      state.tiltY += (targetY - state.tiltY) * follow;
      const angle = Math.atan2(state.targetY, state.targetX);
      const hueTarget = !reduce && settings.interactive && state.inside ? angle * settings.hueShift : state.hue;
      let delta = hueTarget - state.hue;
      delta = Math.atan2(Math.sin(delta), Math.cos(delta));
      state.hue += delta * (1 - Math.exp(-dt / 0.25));
      state.hover += (((!reduce && settings.interactive && state.inside) ? 1 : 0) - state.hover) * (1 - Math.exp(-dt / 0.2));
      if (state.intro > 0) state.intro = Math.max(0, state.intro - dt / 1.4);

      rippleData.fill(0);
      state.ripples = state.ripples.filter((r) => (r.age += dt) < 1.3);
      state.ripples.slice(-RIPPLES).forEach((r, i) => {
        rippleData.set([r.x * dpr, r.y * dpr, r.age, 1], i * 4);
      });

      const width = canvas.width;
      const height = canvas.height;
      // Scale text to fill ~82% of box width (capped vertically so waves & tilt never clip)
      const boxAspect = width / Math.max(1, height);
      const planeHeight = Math.min(0.84 * settings.textScale, (boxAspect * 0.88) / Math.max(0.1, state.textAspect));

      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textTexture);
      gl.uniform1i(uniforms.uText, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, glyphTexture);
      gl.uniform1i(uniforms.uGlyphs, 1);
      gl.uniform2f(uniforms.uSize, width, height);
      gl.uniform2f(uniforms.uCell, settings.cellSize * 0.62 * dpr, settings.cellSize * dpr);
      gl.uniform1f(uniforms.uGlyphCount, state.glyphCount);
      gl.uniform1f(uniforms.uTextAspect, state.textAspect);
      gl.uniform1f(uniforms.uPlaneHeight, planeHeight);
      gl.uniform2f(uniforms.uTilt, state.tiltX, state.tiltY);
      gl.uniform1f(uniforms.uTime, state.time);
      gl.uniform1f(uniforms.uWaves, settings.waves);
      gl.uniform1f(uniforms.uWaveSpeed, settings.waveSpeed);
      gl.uniform1f(uniforms.uChroma, settings.chroma);
      gl.uniform1f(uniforms.uBlocks, settings.blocks);
      gl.uniform3fv(uniforms.uColors, colorData);
      gl.uniform1f(uniforms.uHue, state.hue);
      gl.uniform2f(uniforms.uPointer, state.pointerX * dpr, state.pointerY * dpr);
      gl.uniform1f(uniforms.uHover, state.hover);
      gl.uniform1f(uniforms.uScramble, settings.scramble);
      gl.uniform4fv(uniforms.uRipples, rippleData);
      gl.uniform1f(uniforms.uIntro, state.intro);
      gl.uniform1f(uniforms.uLight, settings.light ? 1 : 0);
      gl.uniform1f(uniforms.uReady, state.ready ? 1 : 0);
      gl.uniform1f(uniforms.uGlyphBoost, options.glyphBoost ?? 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      hasRendered = true;
    }

    function locate(event) {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      state.pointerX = x;
      state.pointerY = y;
      state.targetX = clamp((x / Math.max(1, rect.width)) * 2 - 1, -1, 1);
      state.targetY = clamp((y / Math.max(1, rect.height)) * 2 - 1, -1, 1);
    }

    container.addEventListener("pointermove", (e) => { locate(e); state.inside = true; });
    container.addEventListener("pointerleave", () => { state.inside = false; });
    container.addEventListener("pointerdown", (e) => {
      if (reduce || !settings.interactive || !settings.clickRipple) return;
      locate(e);
      state.ripples.push({ x: state.pointerX, y: state.pointerY, age: 0 });
      if (typeof window.__PAGE_RIPPLE__ === "function") {
        window.__PAGE_RIPPLE__(e.clientX, e.clientY);
      }
    });

    const ro = new ResizeObserver(() => { resizePending = true; });
    ro.observe(container);

    if (programLinked) build();
    applyResize();
    raf = requestAnimationFrame(frame);

    return {
      playIntro() {
        if (!reduce) {
          state.introPlayed = true;
          state.intro = 1;
        }
      },
      destroy() {
        cancelAnimationFrame(raf);
        ro.disconnect();
        gl.deleteTexture(textTexture);
        gl.deleteTexture(glyphTexture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      },
    };
  }

  window.mountASCIIText = mountASCIIText;
  const host = document.getElementById("ascii-title");
  if (host) {
    // Let the shell paint immediately before WebGL2 context creation & shader compile.
    requestAnimationFrame(() => {
      window.__ASCII_TITLE__ = mountASCIIText(host, {
        text: "Pick a song",
        fontWeight: 600,
        asciiFontSize: 8,
        colors: ["#ec4899", "#ffffff", "#005aec"],
        textScale: 1,
        blocks: 0,
        waves: 0.6,
        waveSpeed: 0.6,
        chroma: 0.3,
        tilt: 0.45,
        hueShift: 0,
        scramble: 1,
        clickRipple: true,
        intro: true,
        idle: true,
        interactive: true,
        charset: " .s:-=s+*#%g",
      });
    });
  }

  const cakeHost = document.getElementById("cake-ascii-title");
  if (cakeHost) {
    const mountCakeTitle = () => {
      if (window.__CAKE_ASCII_TITLE__) return;
      const titleWrap = cakeHost.closest(".cake-title");
      window.__CAKE_ASCII_TITLE__ = mountASCIIText(cakeHost, {
        text: "Happyyy 17^th^\nBirthdayyy!¡!",
        fontWeight: 700,
        asciiFontSize: 4.5,
        colors: ["#ff9bd0", "#ffffff", "#93c5fd"],
        glyphBoost: 2.0,
        textScale: 1.04,
        blocks: 0,
        waves: 0.28,
        waveSpeed: 0.48,
        chroma: 0.16,
        tilt: 0.26,
        hueShift: 0,
        scramble: 1,
        clickRipple: true,
        intro: true,
        idle: true,
        interactive: true,
        charset: " .s:-=s+*#%g",
        isActive: () => Boolean(titleWrap && titleWrap.classList.contains("is-revealed")),
      });
    };
    // Mount only once the cake title is revealed so startup & picker never pay for a second WebGL context.
    const titleWrap = cakeHost.closest(".cake-title");
    if (titleWrap && typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => {
        if (titleWrap.classList.contains("is-revealed")) {
          obs.disconnect();
          mountCakeTitle();
        }
      });
      obs.observe(titleWrap, { attributes: true, attributeFilter: ["class"] });
    }
  }
})();
