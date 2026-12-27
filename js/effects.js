/* ==========================================================================
   RecDiary · effects.js
   Escenario vivo (estrellas, luciérnagas) y pequeños sonidos sintetizados
   con Web Audio: pasar páginas, abrir el diario y añadir una historia.
   ========================================================================== */

(function () {
  "use strict";

  const RD = (window.RecDiary = window.RecDiary || {});

  function seeded(seed) {
    let state = seed;
    return function () {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return state / 4294967296;
    };
  }

  /* ------------------------------------------------------------------------
     Escenario
     ------------------------------------------------------------------------ */

  function buildStars() {
    const container = document.getElementById("stars");
    if (!container) return;
    const random = seeded(20260312);
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 110; i += 1) {
      const star = document.createElement("span");
      star.className = i % 11 === 0 ? "star star--bright" : "star";
      star.style.setProperty("--x", (random() * 100).toFixed(2) + "%");
      star.style.setProperty("--y", (random() * 64).toFixed(2) + "%");
      star.style.setProperty("--size", (1 + random() * 1.8).toFixed(2) + "px");
      star.style.setProperty("--dur", (2.4 + random() * 3.8).toFixed(2) + "s");
      star.style.setProperty("--delay", (-random() * 5).toFixed(2) + "s");
      fragment.appendChild(star);
    }
    container.appendChild(fragment);
  }

  function buildFireflies() {
    const container = document.getElementById("fireflies");
    if (!container) return;
    const random = seeded(20260618);
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 18; i += 1) {
      const firefly = document.createElement("span");
      firefly.className = "firefly";
      firefly.style.setProperty("--x", (4 + random() * 92).toFixed(2) + "%");
      firefly.style.setProperty("--y", (42 + random() * 50).toFixed(2) + "%");
      firefly.style.setProperty("--size", (2.6 + random() * 2.6).toFixed(2) + "px");
      firefly.style.setProperty("--dx", (random() * 80 - 40).toFixed(0) + "px");
      firefly.style.setProperty("--dy", (random() * 60 - 30).toFixed(0) + "px");
      firefly.style.setProperty("--dur", (6 + random() * 7).toFixed(2) + "s");
      firefly.style.setProperty("--delay", (-random() * 8).toFixed(2) + "s");
      fragment.appendChild(firefly);
    }
    container.appendChild(fragment);
  }

  function initScene() {
    buildStars();
    buildFireflies();
  }

  /* ------------------------------------------------------------------------
     Sonido (Web Audio API, sin archivos externos)
     ------------------------------------------------------------------------ */

  let audioContext = null;
  let noiseBuffer = null;

  function soundAllowed() {
    return RD.Store && RD.Store.isSoundEnabled();
  }

  function getContext() {
    if (!soundAllowed()) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioContext) audioContext = new Ctx();
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(function () {
        /* El navegador puede bloquear el audio hasta el siguiente gesto. */
      });
    }
    return audioContext;
  }

  function getNoise(ctx) {
    if (noiseBuffer) return noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 0.4);
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      const fade = 1 - i / length;
      data[i] = (Math.random() * 2 - 1) * fade * fade;
    }
    return noiseBuffer;
  }

  function playSwoosh(ctx, options) {
    const now = ctx.currentTime + (options.delay || 0);
    const source = ctx.createBufferSource();
    source.buffer = getNoise(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = options.filterType || "bandpass";
    filter.Q.value = options.q || 0.8;
    filter.frequency.setValueAtTime(options.startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(options.peakFreq, now + options.duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(options.endFreq, now + options.duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(options.volume, now + options.duration * 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + options.duration + 0.02);
  }

  function playTone(ctx, frequency, startOffset, duration, volume, type) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playFlip(direction) {
    const ctx = getContext();
    if (!ctx) return;
    if (direction === "prev") {
      playSwoosh(ctx, { startFreq: 1600, peakFreq: 1100, endFreq: 520, duration: 0.3, volume: 0.07 });
    } else {
      playSwoosh(ctx, { startFreq: 640, peakFreq: 1900, endFreq: 820, duration: 0.32, volume: 0.085 });
    }
  }

  function playOpen() {
    const ctx = getContext();
    if (!ctx) return;
    playSwoosh(ctx, { filterType: "lowpass", startFreq: 420, peakFreq: 1400, endFreq: 380, duration: 0.6, volume: 0.08, q: 0.5 });
    playTone(ctx, 659.25, 0.34, 0.7, 0.035, "sine");
    playTone(ctx, 987.77, 0.46, 0.85, 0.028, "sine");
    playTone(ctx, 1318.5, 0.58, 0.9, 0.018, "triangle");
  }

  function playChime() {
    const ctx = getContext();
    if (!ctx) return;
    playTone(ctx, 880, 0, 0.55, 0.045, "sine");
    playTone(ctx, 1318.5, 0.11, 0.7, 0.032, "sine");
    playTone(ctx, 1760, 0.22, 0.8, 0.02, "triangle");
  }

  RD.Effects = {
    initScene: initScene,
    playFlip: playFlip,
    playOpen: playOpen,
    playChime: playChime
  };
})();
