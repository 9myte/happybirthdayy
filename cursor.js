(function () {
  "use strict";

  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Dedicated transparent overlay canvas for both ASCII sparkle trail & full-page text click ripples
  const trailCanvas = document.createElement("canvas");
  trailCanvas.id = "cursor-trail-canvas";
  trailCanvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(trailCanvas);
  const ctx = trailCanvas.getContext("2d");

  let viewW = 0;
  let viewH = 0;
  let dpr = 1;
  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    trailCanvas.width = Math.max(1, Math.floor(viewW * dpr));
    trailCanvas.height = Math.max(1, Math.floor(viewH * dpr));
    trailCanvas.style.width = viewW + "px";
    trailCanvas.style.height = viewH + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const GLYPHS = ["*", "+", "·", "✦", "✧", "⋆", "˚", "°", "∗", ":"];
  const PALETTE = [
    "#ffd1e7", // soft baby pink
    "#ffb3d7", // pastel bubblegum pink
    "#fff2f8", // milky blush white
    "#ffc2e2", // candy pink
    "#ffe0f0", // pale rose
    "#ead1ff", // tiny whisper of pastel lavender
  ];
  const MAX_PARTICLES = 90;
  const particles = [];
  const ripples = [];
  const FONT_FAMILY = '"JetBrains Mono", ui-monospace, Consolas, Menlo, monospace';
  let trailRaf = 0;
  let lastFrameMs = 0;

  function startTrailLoop() {
    if (trailRaf || reducedMotion) return;
    lastFrameMs = performance.now();
    trailRaf = requestAnimationFrame(tickTrail);
  }

  // Trigger a full-viewport expanding ASCII + soft neon-pink shockwave ripple from (x, y)
  window.__PAGE_RIPPLE__ = function triggerPageRipple(x, y) {
    if (reducedMotion) return;
    const maxR = Math.hypot(Math.max(x, viewW - x), Math.max(y, viewH - y)) + 48;
    const seeds = [];
    const ringCount = 56;
    for (let i = 0; i < ringCount; i++) {
      seeds.push({
        ang: (i / ringCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.08,
        rOff: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        glyph: GLYPHS[(Math.random() * GLYPHS.length) | 0],
        color: PALETTE[(Math.random() * PALETTE.length) | 0],
        size: 10 + Math.random() * 6,
      });
    }
    ripples.push({ x, y, age: 0, dur: 1.55, maxR, seeds });
    if (ripples.length > 4) ripples.shift();
    startTrailLoop();
  };

  function tickTrail(now) {
    trailRaf = 0;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameMs) / 1000));
    lastFrameMs = now;

    ctx.clearRect(0, 0, viewW, viewH);
    if (!particles.length && !ripples.length) return;

    // 1) Full-page expanding ASCII shockwave ripples
    let rWrite = 0;
    for (let i = 0; i < ripples.length; i++) {
      const rp = ripples[i];
      rp.age += dt;
      if (rp.age >= rp.dur) continue;

      const u = rp.age / rp.dur;
      // Fast crisp launch decelerating smoothly across the entire viewport
      const eased = 1 - Math.pow(1 - u, 2.35);
      const radius = eased * rp.maxR;
      const fade = (1 - Math.pow(u, 1.35)) * Math.min(1, u / 0.06);

      ctx.save();
      // Subtle translucent neon-pink shockwave ring
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 168, 212, ${(fade * 0.34).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.0, 2.8 * (1 - u * 0.65));
      ctx.shadowColor = "rgba(255, 128, 192, 0.55)";
      ctx.shadowBlur = 14;
      ctx.stroke();

      // Secondary trailing soft inner echo ring
      if (radius > 28) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius - 22, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 218, 236, ${(fade * 0.16).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.shadowBlur = 6;
        ctx.stroke();
      }

      // ASCII sparkle glyphs riding around the expanding wave
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(255, 138, 196, 0.65)";
      ctx.shadowBlur = 7;
      for (let s = 0; s < rp.seeds.length; s++) {
        const sd = rp.seeds[s];
        const a = sd.ang + Math.sin(rp.age * 2.2 + sd.phase) * 0.018;
        const rr = Math.max(0, radius + sd.rOff * (0.4 + 0.6 * eased));
        const gx = rp.x + Math.cos(a) * rr;
        const gy = rp.y + Math.sin(a) * rr;
        if (gx < -24 || gx > viewW + 24 || gy < -24 || gy > viewH + 24) continue;
        const tw = 0.65 + 0.35 * Math.sin(rp.age * 16 + sd.phase);
        ctx.globalAlpha = Math.max(0, Math.min(1, fade * tw * 0.85));
        ctx.font = `600 ${(sd.size * (0.85 + 0.35 * (1 - u))).toFixed(1)}px ${FONT_FAMILY}`;
        ctx.fillStyle = sd.color;
        ctx.fillText(sd.glyph, gx, gy);
      }
      ctx.restore();

      ripples[rWrite++] = rp;
    }
    ripples.length = rWrite;

    // 2) Cursor ASCII sparkle trail
    if (particles.length) {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(255, 138, 196, 0.72)";

      let write = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) continue;

        const u = p.age / p.life;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy = p.vy * 0.94 - 14 * dt; // soft upward fairy drift
        p.rot += p.vrot * dt;

        const fadeIn = u < 0.14 ? u / 0.14 : 1;
        const fadeOut = 1 - Math.pow(u, 1.45);
        const twinkle = 0.78 + 0.22 * Math.sin(p.age * 20 + p.twinkle);
        const alpha = Math.max(0, Math.min(1, fadeIn * fadeOut * twinkle));
        const scale = u < 0.2 ? 0.55 + (u / 0.2) * 0.5 : 1.05 - (u - 0.2) * 0.65;
        const ch = (u > 0.35 && u < 0.68) ? p.altGlyph : p.glyph;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(scale, scale);
        ctx.globalAlpha = alpha;
        ctx.font = `600 ${p.size.toFixed(1)}px ${FONT_FAMILY}`;
        ctx.shadowBlur = 7;
        ctx.fillStyle = p.color;
        ctx.fillText(ch, 0, 0);
        ctx.restore();

        particles[write++] = p;
      }
      particles.length = write;
    }

    if (particles.length || ripples.length) {
      trailRaf = requestAnimationFrame(tickTrail);
    }
  }

  // Fine-pointer desktop only for the custom cursor element
  if (!finePointer) return;

  // Create muted dusty-rose ASCII glyph cursor (centered hotspot at exact pointer coords)
  const cursorEl = document.createElement("div");
  cursorEl.className = "pastel-cursor";
  cursorEl.setAttribute("aria-hidden", "true");
  cursorEl.innerHTML =
    '<div class="pastel-cursor__inner">' +
    '<span class="pastel-cursor__bracket pastel-cursor__bracket--l">[</span>' +
    '<span class="pastel-cursor__glyph">✧</span>' +
    '<span class="pastel-cursor__bracket pastel-cursor__bracket--r">]</span>' +
    "</div>";
  document.body.appendChild(cursorEl);

  const INTERACTIVE_SEL = "button, a, [role='button'], .song-art, .song-meta, .cake-polaroid, .cake-letter, .letter-modal__close, #ascii-title, #cake-ascii-title, .vinyl-record";

  let cursorX = -100;
  let cursorY = -100;
  let lastSpawnX = null;
  let lastSpawnY = null;
  let cursorVisible = false;
  let cursorHover = false;
  let cursorDown = false;
  let cursorRaf = 0;

  function applyCursorTransform() {
    cursorRaf = 0;
    cursorEl.style.transform = `translate3d(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px, 0)`;
  }

  function scheduleCursor() {
    if (!cursorRaf) cursorRaf = requestAnimationFrame(applyCursorTransform);
  }

  function spawnSparkle(x, y, burst) {
    if (reducedMotion) return;
    if (particles.length >= MAX_PARTICLES) particles.shift();
    const ang = burst ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * Math.PI * 2;
    const spd = burst ? 36 + Math.random() * 58 : 8 + Math.random() * 24;
    const life = (burst ? 0.52 : 0.44) + Math.random() * 0.28;
    const isTiny = Math.random() < 0.35;
    particles.push({
      x: x + (Math.random() - 0.5) * (burst ? 6 : 8),
      y: y + (Math.random() - 0.5) * (burst ? 6 : 8),
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - (burst ? 12 : 16),
      age: 0,
      life,
      size: isTiny ? 11 + Math.random() * 3 : 13 + Math.random() * 6,
      glyph: GLYPHS[(Math.random() * GLYPHS.length) | 0],
      altGlyph: GLYPHS[(Math.random() * GLYPHS.length) | 0],
      color: PALETTE[(Math.random() * PALETTE.length) | 0],
      rot: (Math.random() - 0.5) * 0.55,
      vrot: (Math.random() - 0.5) * 1.6,
      twinkle: Math.random() * Math.PI * 2,
    });
    startTrailLoop();
  }

  function spawnBurst(x, y, count) {
    for (let i = 0; i < count; i++) spawnSparkle(x, y, true);
  }

  function updateHoverState(target) {
    const nextHover = Boolean(target && target.closest && target.closest(INTERACTIVE_SEL));
    if (nextHover !== cursorHover) {
      cursorHover = nextHover;
      cursorEl.classList.toggle("is-hover", cursorHover);
    }
  }

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    cursorX = e.clientX;
    cursorY = e.clientY;
    if (!cursorVisible) {
      cursorVisible = true;
      cursorEl.classList.add("is-visible");
    }
    scheduleCursor();
    updateHoverState(e.target);

    if (!reducedMotion) {
      if (lastSpawnX === null) {
        lastSpawnX = cursorX;
        lastSpawnY = cursorY;
        spawnSparkle(cursorX + 4, cursorY + 4, false);
      } else {
        const dx = cursorX - lastSpawnX;
        const dy = cursorY - lastSpawnY;
        const dist = Math.hypot(dx, dy);
        const step = 11;
        if (dist >= step) {
          const count = Math.min(4, Math.floor(dist / step));
          for (let i = 1; i <= count; i++) {
            const t = i / count;
            spawnSparkle(lastSpawnX + dx * t + 3, lastSpawnY + dy * t + 3, false);
          }
          lastSpawnX = cursorX;
          lastSpawnY = cursorY;
        }
      }
    }
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    cursorDown = true;
    cursorEl.classList.add("is-down");
    cursorX = e.clientX;
    cursorY = e.clientY;
    scheduleCursor();
    spawnBurst(cursorX + 2, cursorY + 2, 8);
  }, { passive: true });

  window.addEventListener("pointerup", () => {
    if (!cursorDown) return;
    cursorDown = false;
    cursorEl.classList.remove("is-down");
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    cursorVisible = false;
    lastSpawnX = null;
    lastSpawnY = null;
    cursorEl.classList.remove("is-visible");
  });

  window.addEventListener("blur", () => {
    cursorVisible = false;
    cursorDown = false;
    lastSpawnX = null;
    lastSpawnY = null;
    cursorEl.classList.remove("is-visible", "is-down");
  });
})();
