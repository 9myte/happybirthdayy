(function () {
  "use strict";

  const DATA = window.CAKE_LYRICS || {};
  const songPage = document.querySelector(".song-page");
  const container = document.getElementById("cake-lyrics");
  if (!songPage || !container) return;

  const songAudio = {
    lovers: document.getElementById("lovers-rock-audio"),
    dark: document.getElementById("better-in-the-dark-audio"),
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Apple Music iOS 18 motion & optics tuning
  const LINE_LEAD_MS = 180;          // rise just ahead of vocal attack
  const INTERLUDE_MIN_GAP_MS = 4200; // show breathing dots for breaks >= 4.2s
  const INTERLUDE_IN_MS = 580;       // enter smoothly after previous phrase
  const INTERLUDE_OUT_MS = 480;      // dissolve gently before next phrase
  const FEATHER_PCT = 44;            // silky wide liquid gradient edge
  const HALF_FEATHER = FEATHER_PCT * 0.5;
  const SPRING_K = 190;              // organic Apple-weighted spring stiffness
  const SPRING_C = 17;               // light under-damping for living settle
  const EXIT_CLEANUP_MS = 640;
  const DRIFT_SNAP_SEC = 0.28;
  const DRIFT_LERP = 0.22;

  const state = {
    songId: null,
    audio: null,
    lines: [],
    activeKey: null,
    activeEl: null,
    activeSyls: [],
    exitingEls: new Set(),
    rafId: null,
    energy: 0,
    lastEnergy: -1,
    // Hybrid audio clock (eliminates HTML5 currentTime stair-stepping)
    clockTimeSec: 0,
    lastAudioTimeSec: 0,
    lastSysTimeMs: 0,
    previewMode: false,
    previewTimeSec: 0,
    isOnCake: false,
    boundAudio: null,
    listeners: null,
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function easeOutSine(x) {
    return Math.sin((clamp(x, 0, 1) * Math.PI) / 2);
  }

  function computeLineFit(charLen) {
    // Keep every line comfortably on ONE single line at bottom right
    if (charLen <= 22) return 1.0;
    if (charLen <= 28) return 0.94;
    if (charLen <= 33) return 0.87;
    if (charLen <= 38) return 0.79;
    return 0.73;
  }

  function findLineIndex(lines, tMs) {
    let lo = 0;
    let hi = lines.length - 1;
    let ans = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (lines[mid].t - LINE_LEAD_MS <= tMs) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  }

  function resolveCue(lines, tMs, durationMs) {
    if (!lines.length) return { key: null, nextLineStart: null, gapStart: 0 };

    const first = lines[0];
    if (tMs < first.t - LINE_LEAD_MS) {
      if (first.t >= 2600 && tMs < first.t - INTERLUDE_OUT_MS) {
        return { key: "eq", gapStart: 0, nextLineStart: first.t };
      }
      return { key: null, gapStart: 0, nextLineStart: first.t };
    }

    const idx = findLineIndex(lines, tMs);
    if (idx < 0) return { key: null, gapStart: 0, nextLineStart: first.t };

    const line = lines[idx];
    const next = lines[idx + 1] || null;

    if (next) {
      const gap = next.t - line.e;
      if (gap >= INTERLUDE_MIN_GAP_MS) {
        if (tMs >= line.e + INTERLUDE_IN_MS && tMs < next.t - INTERLUDE_OUT_MS) {
          return { key: "eq", gapStart: line.e + INTERLUDE_IN_MS, nextLineStart: next.t };
        }
        if (tMs >= next.t - INTERLUDE_OUT_MS && tMs < next.t - LINE_LEAD_MS) {
          return { key: null, gapStart: line.e, nextLineStart: next.t };
        }
      }
      return { key: idx, gapStart: null, nextLineStart: next.t };
    }

    if (tMs > line.e + 2400) {
      if (durationMs && tMs < durationMs - 2000 && durationMs - line.e >= INTERLUDE_MIN_GAP_MS) {
        return { key: "eq", gapStart: line.e + 2400, nextLineStart: durationMs };
      }
      return { key: null, gapStart: null, nextLineStart: null };
    }
    return { key: idx, gapStart: null, nextLineStart: null };
  }

  function buildLineElement(line) {
    const fullText = line.s.map((x) => x[0]).join("");
    const fit = computeLineFit(fullText.length);

    const el = document.createElement("div");
    el.className = "am-lyric-line is-entering";
    el.style.setProperty("--fit", fit.toFixed(3));

    const sylRecords = [];
    let wordEl = null;

    for (let i = 0; i < line.s.length; i++) {
      const [rawText, startMs, endMs] = line.s[i];
      const hasTrailingSpace = /\s$/.test(rawText);
      const text = rawText.replace(/\s+$/, "");

      if (!wordEl) {
        wordEl = document.createElement("span");
        wordEl.className = "am-word";
        el.appendChild(wordEl);
      }

      if (text.length) {
        const durMs = Math.max(80, endMs - startMs);
        const isHeld = durMs >= 580;

        // 3-layer pure optical glyph structure:
        //   1) __base : dim translucent letterform
        //   2) __glow : unclipped optical bloom radiating freely (ZERO box-clipping!)
        //   3) __lit  : razor-sharp background-clip:text liquid gradient wipe
        const sylEl = document.createElement("span");
        sylEl.className = isHeld ? "am-syl is-held" : "am-syl";

        const baseEl = document.createElement("span");
        baseEl.className = "am-syl__base";
        baseEl.textContent = text;

        const glowEl = document.createElement("span");
        glowEl.className = "am-syl__glow";
        glowEl.setAttribute("aria-hidden", "true");
        glowEl.textContent = text;

        const litEl = document.createElement("span");
        litEl.className = "am-syl__lit";
        litEl.setAttribute("aria-hidden", "true");
        litEl.textContent = text;

        sylEl.appendChild(baseEl);
        sylEl.appendChild(glowEl);
        sylEl.appendChild(litEl);
        wordEl.appendChild(sylEl);

        const emph = clamp((durMs - 190) / 760, 0, 1);
        sylRecords.push({
          el: sylEl,
          glowEl,
          litEl,
          startMs,
          endMs,
          durMs,
          isHeld,
          liftTarget: -(2.2 + emph * 3.0),
          scaleTarget: 1.02 + emph * 0.036,
          y: 0,
          vy: 0,
          s: 1,
          vs: 0,
          lastP: -1,
          lastGlow: -1,
        });
      }

      if (hasTrailingSpace) {
        el.appendChild(document.createTextNode(" "));
        wordEl = null;
      }
    }

    return { el, sylRecords };
  }

  function buildEqElement() {
    const el = document.createElement("div");
    el.className = "am-lyric-line am-lyric-eq is-entering";
    el.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 4; i++) {
      const bar = document.createElement("span");
      bar.className = "am-eq-bar am-eq-bar--" + i;
      el.appendChild(bar);
    }
    return { el, sylRecords: [] };
  }

  function exitElement(el) {
    if (!el || state.exitingEls.has(el)) return;
    // Cap simultaneous exiting elements so rapid scrubbing never stacks stale layers
    if (state.exitingEls.size >= 2) {
      const oldest = state.exitingEls.values().next().value;
      if (oldest) {
        state.exitingEls.delete(oldest);
        if (oldest.parentNode) oldest.parentNode.removeChild(oldest);
      }
    }
    state.exitingEls.add(el);
    el.classList.remove("is-entering", "is-active");
    el.classList.add("is-exiting");
    const done = () => {
      state.exitingEls.delete(el);
      if (el.parentNode) el.parentNode.removeChild(el);
    };
    window.setTimeout(done, EXIT_CLEANUP_MS);
  }

  function swapToCue(cueKey, lines) {
    if (cueKey === state.activeKey) return;

    if (state.activeEl) {
      exitElement(state.activeEl);
      state.activeEl = null;
      state.activeSyls = [];
    }

    state.activeKey = cueKey;
    if (cueKey === null) {
      container.dataset.cue = "none";
      return;
    }

    let built;
    if (cueKey === "eq") {
      built = buildEqElement();
      container.dataset.cue = "eq";
    } else {
      built = buildLineElement(lines[cueKey]);
      container.dataset.cue = "line";
    }

    const nextEl = built.el;
    container.appendChild(nextEl);
    state.activeEl = nextEl;
    state.activeSyls = built.sylRecords;

    requestAnimationFrame(() => {
      if (state.activeEl === nextEl) {
        nextEl.classList.remove("is-entering");
        nextEl.classList.add("is-active");
      }
    });
  }

  function clearAll() {
    if (state.activeEl) {
      exitElement(state.activeEl);
      state.activeEl = null;
    }
    state.activeKey = null;
    state.activeSyls = [];
    container.dataset.cue = "none";
    state.energy = 0;
    container.style.setProperty("--line-energy", "0");
    state.lastEnergy = 0;
  }

  function updateSyllables(tMs, dtSec) {
    const syls = state.activeSyls;
    if (!syls.length) return;

    let maxGlow = 0;

    for (let i = 0; i < syls.length; i++) {
      const sy = syls[i];
      const rawP = (tMs - sy.startMs) / sy.durMs;
      const p = clamp(rawP, 0, 1);

      // Update silky wide-feathered glyph-clipped gradient sweep
      if (Math.abs(p - sy.lastP) > 0.002 || (p === 0 && sy.lastP !== 0) || (p === 1 && sy.lastP !== 1)) {
        sy.lastP = p;
        if (p <= 0) {
          sy.litEl.style.setProperty("--p-a", "-44%");
          sy.litEl.style.setProperty("--p-m", "-22%");
          sy.litEl.style.setProperty("--p-b", "0%");
        } else if (p >= 1) {
          sy.litEl.style.setProperty("--p-a", "100%");
          sy.litEl.style.setProperty("--p-m", "122%");
          sy.litEl.style.setProperty("--p-b", "144%");
        } else {
          const a = p * (100 + FEATHER_PCT) - FEATHER_PCT;
          const m = a + HALF_FEATHER;
          const b = a + FEATHER_PCT;
          sy.litEl.style.setProperty("--p-a", a.toFixed(2) + "%");
          sy.litEl.style.setProperty("--p-m", m.toFixed(2) + "%");
          sy.litEl.style.setProperty("--p-b", b.toFixed(2) + "%");
        }
      }

      // Free optical bloom envelope (no bounding-box clipping!)
      let glow = 0;
      if (rawP >= -0.06 && rawP <= 1) {
        const attack = easeOutSine(clamp((rawP + 0.06) / 0.28, 0, 1));
        const holdWave = sy.isHeld ? 0.88 + 0.12 * Math.sin(clamp(rawP, 0, 1) * Math.PI * 2.2) : 1.0;
        const release = 1 - 0.18 * Math.pow(clamp((rawP - 0.65) / 0.35, 0, 1), 1.4);
        glow = clamp(attack * holdWave * release, 0, 1);
      } else if (rawP > 1) {
        const tailMs = sy.isHeld ? 720 : 520;
        const tail = clamp(1 - (tMs - sy.endMs) / tailMs, 0, 1);
        glow = tail * tail * (sy.isHeld ? 0.56 : 0.36);
      }
      if (glow > maxGlow) maxGlow = glow;

      if (Math.abs(glow - sy.lastGlow) > 0.012) {
        sy.lastGlow = glow;
        sy.glowEl.style.opacity = glow.toFixed(3);
      }

      // Under-damped organic spring lift & gentle scale
      if (reducedMotion) continue;

      const isActive = tMs >= sy.startMs - 55 && tMs <= sy.endMs + 110;
      // Subtle anticipation wave when previous syllable is finishing
      const isTrailing = !isActive && tMs > sy.endMs + 110 && tMs < sy.endMs + 280;
      const targetY = isActive ? sy.liftTarget : (isTrailing ? sy.liftTarget * 0.22 : 0);
      const targetS = isActive ? sy.scaleTarget : (isTrailing ? 1 + (sy.scaleTarget - 1) * 0.2 : 1);

      if (dtSec > 0) {
        const ay = SPRING_K * (targetY - sy.y) - SPRING_C * sy.vy;
        sy.vy += ay * dtSec;
        sy.y += sy.vy * dtSec;

        const as = SPRING_K * (targetS - sy.s) - SPRING_C * sy.vs;
        sy.vs += as * dtSec;
        sy.s += sy.vs * dtSec;
      } else {
        sy.y = targetY;
        sy.vy = 0;
        sy.s = targetS;
        sy.vs = 0;
      }

      if (Math.abs(sy.y) < 0.02 && Math.abs(sy.vy) < 0.02 && targetY === 0) sy.y = 0;
      if (Math.abs(sy.s - 1) < 0.001 && Math.abs(sy.vs) < 0.001 && targetS === 1) sy.s = 1;

      sy.el.style.transform =
        "translate3d(0," + sy.y.toFixed(2) + "px,0) scale(" + sy.s.toFixed(3) + ")";
    }

    // Smooth ambient energy aura behind active line
    state.energy = dtSec > 0 ? state.energy + (maxGlow - state.energy) * Math.min(1, dtSec * 5.5) : maxGlow;
    if (Math.abs(state.energy - state.lastEnergy) > 0.015) {
      state.lastEnergy = state.energy;
      container.style.setProperty("--line-energy", state.energy.toFixed(3));
    }
  }

  function updateEqHeat(tMs, gapStart, nextLineStart) {
    if (state.activeKey !== "eq" || !state.activeEl || !nextLineStart) return;
    const total = Math.max(1, nextLineStart - gapStart);
    const prog = clamp((tMs - gapStart) / total, 0, 1);
    state.activeEl.style.setProperty("--eq-heat", prog.toFixed(3));
    const aura = 0.24 + prog * 0.4;
    if (Math.abs(aura - state.lastEnergy) > 0.015) {
      state.lastEnergy = aura;
      container.style.setProperty("--line-energy", aura.toFixed(3));
    }
  }

  function stepClock(nowMs) {
    if (state.previewMode) return state.previewTimeSec;
    const audio = state.audio;
    if (!audio) return 0;

    const dtSec = state.lastSysTimeMs ? clamp((nowMs - state.lastSysTimeMs) / 1000, 0, 0.05) : 0;
    state.lastSysTimeMs = nowMs;

    if (audio.paused || audio.ended) {
      state.clockTimeSec = audio.currentTime;
      state.lastAudioTimeSec = audio.currentTime;
      return state.clockTimeSec;
    }

    const raw = audio.currentTime;
    if (raw !== state.lastAudioTimeSec) {
      const drift = raw - state.clockTimeSec;
      if (Math.abs(drift) > DRIFT_SNAP_SEC) {
        state.clockTimeSec = raw;
      } else {
        state.clockTimeSec += drift * DRIFT_LERP;
      }
      state.lastAudioTimeSec = raw;
    } else {
      state.clockTimeSec += dtSec * (audio.playbackRate || 1);
    }

    return state.clockTimeSec;
  }

  function tick(nowMs) {
    state.rafId = null;

    if (!state.isOnCake && !state.previewMode) return;

    const dtSec = state.lastSysTimeMs ? clamp((nowMs - state.lastSysTimeMs) / 1000, 0, 0.05) : 0.016;
    const tSec = stepClock(nowMs);
    const tMs = tSec * 1000;
    const audio = state.audio;
    const isPlaying = state.previewMode || Boolean(audio && !audio.paused && !audio.ended);
    const durationMs = audio && Number.isFinite(audio.duration) ? audio.duration * 1000 : 0;

    container.classList.toggle("is-paused", !isPlaying);

    if (state.lines.length && (isPlaying || tMs > 100)) {
      const cue = resolveCue(state.lines, tMs, durationMs);
      swapToCue(cue.key, state.lines);
      if (cue.key === "eq") {
        updateEqHeat(tMs, cue.gapStart, cue.nextLineStart);
      } else if (typeof cue.key === "number") {
        updateSyllables(tMs, state.previewMode ? 0 : dtSec);
      } else if (state.energy > 0.01) {
        state.energy *= 0.9;
        container.style.setProperty("--line-energy", state.energy.toFixed(3));
      }
    } else if (!isPlaying && tMs <= 100) {
      clearAll();
    }

    if (isPlaying && !state.previewMode) {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function ensureLoop() {
    if (state.rafId !== null) return;
    state.lastSysTimeMs = performance.now();
    state.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function unbindAudio() {
    if (!state.boundAudio || !state.listeners) return;
    const { onPlay, onPause, onSeek, onEnded } = state.listeners;
    state.boundAudio.removeEventListener("play", onPlay);
    state.boundAudio.removeEventListener("playing", onPlay);
    state.boundAudio.removeEventListener("pause", onPause);
    state.boundAudio.removeEventListener("seeking", onSeek);
    state.boundAudio.removeEventListener("seeked", onSeek);
    state.boundAudio.removeEventListener("ended", onEnded);
    state.boundAudio = null;
    state.listeners = null;
  }

  function bindAudio(audio) {
    if (state.boundAudio === audio) return;
    unbindAudio();
    if (!audio) return;

    const onPlay = () => {
      state.previewMode = false;
      state.lastAudioTimeSec = audio.currentTime;
      state.clockTimeSec = audio.currentTime;
      state.lastSysTimeMs = performance.now();
      ensureLoop();
    };
    const onPause = () => {
      state.clockTimeSec = audio.currentTime;
      state.lastAudioTimeSec = audio.currentTime;
      container.classList.add("is-paused");
      stopLoop();
      tick(performance.now());
    };
    const onSeek = () => {
      state.clockTimeSec = audio.currentTime;
      state.lastAudioTimeSec = audio.currentTime;
      state.lastSysTimeMs = performance.now();
      if (state.isOnCake) {
        const cue = resolveCue(
          state.lines,
          audio.currentTime * 1000,
          Number.isFinite(audio.duration) ? audio.duration * 1000 : 0
        );
        swapToCue(cue.key, state.lines);
        if (cue.key === "eq") {
          updateEqHeat(audio.currentTime * 1000, cue.gapStart, cue.nextLineStart);
        } else if (typeof cue.key === "number") {
          updateSyllables(audio.currentTime * 1000, 0);
        }
      }
      if (!audio.paused && !audio.ended) ensureLoop();
    };
    const onEnded = () => {
      stopLoop();
      clearAll();
      container.classList.add("is-paused");
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("playing", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("seeking", onSeek);
    audio.addEventListener("seeked", onSeek);
    audio.addEventListener("ended", onEnded);

    state.boundAudio = audio;
    state.listeners = { onPlay, onPause, onSeek, onEnded };
  }

  function syncFromDOM() {
    if (state.previewMode) return;

    const phase = songPage.dataset.phase;
    const isVisible = songPage.classList.contains("is-visible");
    const isBlooming = songPage.classList.contains("is-blooming");
    const nextSong = songPage.dataset.song || null;
    const onCake = phase === "cake" && isVisible && !isBlooming && Boolean(nextSong);

    if (nextSong !== state.songId) {
      state.songId = nextSong;
      state.lines = (nextSong && DATA[nextSong]) || [];
      state.audio = (nextSong && songAudio[nextSong]) || null;
      clearAll();
      bindAudio(state.audio);
    }

    state.isOnCake = onCake;
    if (!onCake) {
      container.classList.remove("is-revealed");
      container.setAttribute("aria-hidden", "true");
      stopLoop();
      clearAll();
      return;
    }

    container.setAttribute("aria-hidden", "false");
    if (state.audio && !state.audio.paused && !state.audio.ended) {
      state.lastAudioTimeSec = state.audio.currentTime;
      state.clockTimeSec = state.audio.currentTime;
      ensureLoop();
    } else if (state.audio && state.audio.currentTime > 0.1) {
      tick(performance.now());
    }
  }

  const observer = new MutationObserver(syncFromDOM);
  observer.observe(songPage, {
    attributes: true,
    attributeFilter: ["class", "data-phase", "data-song"],
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
    } else if (state.isOnCake && state.audio && !state.audio.paused && !state.audio.ended) {
      state.lastAudioTimeSec = state.audio.currentTime;
      state.clockTimeSec = state.audio.currentTime;
      state.lastSysTimeMs = performance.now();
      ensureLoop();
    }
  });

  syncFromDOM();

  window.__CAKE_LYRICS__ = {
    preview(songId, timeSec) {
      state.previewMode = true;
      state.previewTimeSec = timeSec;
      state.songId = songId;
      state.lines = DATA[songId] || [];
      state.isOnCake = true;
      container.classList.add("is-revealed");
      container.classList.remove("is-paused");
      container.setAttribute("aria-hidden", "false");
      stopLoop();
      const cue = resolveCue(state.lines, timeSec * 1000, 0);
      swapToCue(cue.key, state.lines);
      if (cue.key === "eq") {
        updateEqHeat(timeSec * 1000, cue.gapStart, cue.nextLineStart);
      } else if (typeof cue.key === "number") {
        updateSyllables(timeSec * 1000, 0);
      }
      return { cue: cue.key, songId, timeSec };
    },
    clearPreview() {
      state.previewMode = false;
      state.songId = null;
      state.audio = null;
      unbindAudio();
      clearAll();
      syncFromDOM();
    },
    info() {
      return {
        songs: Object.keys(DATA),
        counts: Object.fromEntries(Object.entries(DATA).map(([k, v]) => [k, v.length])),
        currentSong: state.songId,
        activeKey: state.activeKey,
        isOnCake: state.isOnCake,
      };
    },
  };
})();
