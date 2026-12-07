/* ==========================================================================
   QA WRAPPED 2026 (v4.2 — BULLETPROOF SINGLE-ELEMENT REAL MP3 ENGINE)
   Works reliably on iOS Safari, Android Chrome, Telemost/TG WebView & Desktop!
   ========================================================================== */

const AudioDirector = (() => {
  const player = document.getElementById('storyPlayer');
  let enabled = false;
  let userMuted = false;
  let currentKey = null;
  let currentFile = null;
  let playToken = 0;
  let fadeRaf = null;
  const blobCache = new Map();
  const inFlight = new Set();

  function cancelFade() {
    if (fadeRaf) { cancelAnimationFrame(fadeRaf); fadeRaf = null; }
  }

  function rampIn() {
    cancelFade();
    const start = performance.now();
    try { player.volume = 0.45; } catch {}
    function step(now) {
      const p = Math.min(1, (now - start) / 160);
      try { player.volume = 0.45 + 0.48 * p; } catch {}
      if (p < 1 && enabled) fadeRaf = requestAnimationFrame(step);
      else fadeRaf = null;
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function resolveSrc(file) {
    return blobCache.get(file) || file;
  }

  function preload(trackKey) {
    if (!trackKey || !TRACKS[trackKey]) return;
    const file = TRACKS[trackKey].file;
    if (blobCache.has(file) || inFlight.has(file)) return;
    if (!location.protocol.startsWith('http')) return;
    inFlight.add(file);
    fetch(file)
      .then(r => (r.ok ? r.blob() : null))
      .then(b => {
        if (b) blobCache.set(file, URL.createObjectURL(b));
      })
      .catch(() => {})
      .finally(() => inFlight.delete(file));
  }

  function playTrack(trackKey, forceRestart) {
    if (!trackKey || !TRACKS[trackKey]) trackKey = 'parallel';
    const tr = TRACKS[trackKey];
    const sameFile = (currentFile === tr.file);
    currentKey = trackKey;
    if (!enabled) return;

    // Never restart or swap src if the same audio file is already active in this session
    if (sameFile && !forceRestart && player.src) {
      if (!player.paused) return;
      player.play().catch(() => {});
      return;
    }

    currentFile = tr.file;
    const targetSrc = resolveSrc(tr.file);
    const token = ++playToken;

    cancelFade();
    if (!player.src || (player.src !== targetSrc && !player.src.endsWith(tr.file))) {
      player.src = targetSrc;
      player.load();
    }
    try { player.muted = false; player.volume = 0.85; } catch {}

    const startAt = Number(tr.startSec || 0);
    const applyStart = () => {
      if (startAt > 0 && player.currentTime < startAt) {
        try { player.currentTime = startAt; } catch {}
      }
    };

    const p = player.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (token !== playToken || !enabled) return;
        applyStart();
        rampIn();
      }).catch(() => {
        // Retry once when metadata is ready if browser interrupted during src swap
        const onReady = () => {
          player.removeEventListener('canplay', onReady);
          if (token === playToken && enabled) {
            applyStart();
            player.play().then(() => { if (token === playToken && enabled) rampIn(); }).catch(() => {});
          }
        };
        player.addEventListener('canplay', onReady, { once: true });
      });
    } else {
      applyStart();
      rampIn();
    }
  }

  function autoEnableIfAllowed(trackKey) {
    if (userMuted) return false;
    if (!enabled) {
      enabled = true;
      playTrack(trackKey || currentKey || 'parallel', false);
      return true;
    }
    if (player.paused && currentKey) {
      player.play().catch(() => {});
    }
    return false;
  }

  // Auto-recover if mobile 4G stalls or interrupts an MP3 stream
  player.addEventListener('error', () => {
    if (!enabled || !currentKey) return;
    const token = playToken;
    setTimeout(() => {
      if (token === playToken && enabled) {
        player.load();
        player.play().catch(() => {});
      }
    }, 450);
  });

  function enable(trackKey) {
    userMuted = false;
    enabled = true;
    playTrack(trackKey || currentKey || 'parallel', false);
  }

  function disable() {
    userMuted = true;
    enabled = false;
    playToken++;
    cancelFade();
    try { player.pause(); } catch {}
  }

  function toggle(trackKey) {
    if (enabled) disable();
    else enable(trackKey);
    return enabled;
  }

  function getBassEnergy() {
    const tr = TRACKS[currentKey] || TRACKS.parallel;
    if (!enabled || player.paused) {
      const idleT = performance.now() / 1000;
      const idlePhase = (idleT * (tr.bpm / 60)) % 1;
      return 0.05 + Math.pow(Math.max(0, 1 - idlePhase * 2.2), 2) * 0.14;
    }
    const t = player.currentTime || 0;
    // Use real pre-baked 10Hz low-pass RMS envelope if available
    if (typeof AUDIO_PEAKS !== 'undefined' && AUDIO_PEAKS[tr.file] && AUDIO_PEAKS[tr.file].length) {
      const arr = AUDIO_PEAKS[tr.file];
      const fIdx = Math.max(0, t * 10) % arr.length;
      const i0 = Math.floor(fIdx) % arr.length;
      const i1 = (i0 + 1) % arr.length;
      const frac = fIdx - Math.floor(fIdx);
      const raw = (arr[i0] + (arr[i1] - arr[i0]) * frac) / 99;
      return 0.06 + Math.pow(raw, 1.35) * 0.88;
    }
    const beatPhase = (t * (tr.bpm / 60)) % 1;
    const kick = Math.pow(Math.max(0, 1 - beatPhase * 2.0), 2.4);
    const groove = 0.5 + 0.5 * Math.sin(t * (tr.bpm / 60) * Math.PI);
    return 0.08 + kick * 0.78 + groove * 0.12;
  }

  return {
    playTrack, preload, enable, disable, toggle, autoEnableIfAllowed,
    isEnabled: () => enabled,
    getBassEnergy,
    debugState: () => ({ enabled, userMuted, currentKey, src: player.src, paused: player.paused, time: Number(player.currentTime.toFixed(2)), vol: Number(player.volume.toFixed(2)), readyState: player.readyState })
  };
})();

/* ==========================================================================
   26.12 GENERATIVE ART CANVAS ENGINE (VORTEX • HALFTONE • RAINBOW • MOIRÉ)
   ========================================================================== */
const CanvasFX = (() => {
  const canvas = document.getElementById('vizCanvas');
  const g = canvas.getContext('2d');
  let mode = 'vortex';
  let t = 0;
  let W = 400, H = 740;

  // Precomputed 380 particles for A. L. Crego monochrome vortex
  const particles = Array.from({ length: 380 }, (_, i) => {
    const r = 24 + Math.pow((i / 380), 0.85) * 320;
    return {
      r,
      a: (i * 2.39996) % (Math.PI * 2),
      spd: (0.0022 + (1 / (r + 40)) * 0.45) * (i % 2 === 0 ? 1 : 0.72),
      len: 5 + (i % 14),
      alpha: 0.16 + ((i * 37) % 70) / 100
    };
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = canvas.clientWidth || 400;
    H = canvas.clientHeight || 740;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function drawVortex(bass) {
    g.fillStyle = '#040507';
    g.fillRect(0, 0, W, H);
    const cx = W * 0.52, cy = H * 0.42;
    const boost = 1 + bass * 3.4;

    // Subtle dark moon core glow (26.12 moon tunnel homage)
    const core = g.createRadialGradient(cx, cy, 4, cx, cy, 76);
    core.addColorStop(0, 'rgba(230,238,255,0.16)');
    core.addColorStop(0.35, 'rgba(180,195,220,0.04)');
    core.addColorStop(1, 'transparent');
    g.fillStyle = core;
    g.fillRect(0, 0, W, H);

    g.lineCap = 'round';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.a += p.spd * boost;
      const rr = p.r + Math.sin(t * 1.4 + i) * (2 + bass * 8);
      const x1 = cx + Math.cos(p.a) * rr;
      const y1 = cy + Math.sin(p.a) * rr * 1.12;
      const a2 = p.a + (p.len / Math.max(rr, 28));
      const x2 = cx + Math.cos(a2) * rr;
      const y2 = cy + Math.sin(a2) * rr * 1.12;
      g.strokeStyle = `rgba(238,240,245,${Math.min(0.88, p.alpha * (0.65 + bass))})`;
      g.lineWidth = rr > 140 ? 1.1 : 0.85;
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    }
  }

  function drawHalftone(bass) {
    g.fillStyle = '#070506';
    g.fillRect(0, 0, W, H);
    const step = 10;
    const phase = t * 0.9;
    for (let y = 4; y < H; y += step) {
      for (let x = 4; x < W; x += step) {
        const wave = Math.sin(x * 0.015 + phase) * 58 + Math.cos(x * 0.008 - phase * 0.55) * 34;
        const dist = (y - H * 0.42 + (x - W * 0.5) * 0.36) + wave;
        // Layered halftone ridges: crimson -> vermilion -> gold edge -> dark charcoal
        let col = null, rad = 0;
        if (dist > -170 && dist < -55) {
          col = '#b81116'; rad = 2.6 + bass * 1.1;
        } else if (dist >= -55 && dist < 12) {
          col = '#e83414'; rad = 3.2 + bass * 1.1;
        } else if (dist >= 12 && dist < 52) {
          col = '#ff7b1c'; rad = 3.6 + bass * 1.0;
        } else if (dist >= 52 && dist < 76) {
          col = '#ffce4a'; rad = 3.3 + bass * 0.9;
        } else if (dist >= 76 && dist < 155) {
          col = '#2a1816'; rad = 2.5;
        } else if (dist >= 155 && dist < 245) {
          col = '#171112'; rad = 2.1;
        }
        if (col) {
          g.fillStyle = col;
          g.beginPath();
          g.arc(x, y, rad, 0, Math.PI * 2);
          g.fill();
        }
      }
    }
  }

  function drawRainbow(bass) {
    g.fillStyle = '#060509';
    g.fillRect(0, 0, W, H);
    const step = 9;
    const phase = t * 1.1;
    const palette = ['#2a0b4e', '#8e146e', '#e31c58', '#ff6420', '#ffe033', '#2ee6ff', '#2855ff'];
    for (let y = 2; y < H; y += step) {
      const spine = W * 0.52 + Math.sin(y * 0.013 + phase) * 56 + Math.cos(y * 0.024 - phase * 0.7) * 26;
      const spread = 84 + Math.sin(y * 0.019 - phase) * 24 + bass * 28;
      for (let x = 2; x < W; x += step) {
        const d = Math.abs(x - spine);
        if (d > spread) continue;
        const norm = 1 - d / spread;
        const band = Math.floor(((y / H) * 4.5 + norm * 2.2 + phase * 0.25) * 1.4) % palette.length;
        const sz = Math.max(2.5, norm * (step - 1.6));
        g.fillStyle = palette[(band + palette.length) % palette.length];
        g.fillRect(x - sz / 2, y - sz / 2, sz, sz);
      }
    }
  }

  function drawMoire(bass) {
    g.fillStyle = '#050608';
    g.fillRect(0, 0, W, H);
    const cx1 = W * 0.44 + Math.sin(t * 0.7) * 24;
    const cy1 = H * 0.36 + Math.cos(t * 0.6) * 20;
    const cx2 = W * 0.58 - Math.sin(t * 0.65) * 24;
    const cy2 = H * 0.58 - Math.cos(t * 0.55) * 20;
    const gap = 11;

    const layers = [
      { cx: cx1 - 2.5, cy: cy1, col: 'rgba(255,48,40,0.34)' },
      { cx: cx1 + 2.5, cy: cy1, col: 'rgba(44,245,255,0.34)' },
      { cx: cx1,       cy: cy1, col: 'rgba(240,242,248,0.22)' },
      { cx: cx2,       cy: cy2, col: 'rgba(240,242,248,0.26)' }
    ];
    g.lineWidth = 1.15;
    for (const L of layers) {
      g.strokeStyle = L.col;
      for (let r = 16; r < 420; r += gap) {
        g.beginPath();
        g.arc(L.cx, L.cy, r + bass * 10, 0, Math.PI * 2);
        g.stroke();
      }
    }
  }

  const stageEl = document.getElementById('stage');
  let beatColor = '255,255,255';
  let isLightBg = false;
  let trackName = 'parallel';

  // Deterministic particles for bokeh, sonar, spotlight & radar
  const bokehDots = Array.from({ length: 12 }, (_, i) => ({
    x: ((i * 73 + 29) % 100) / 100,
    y: ((i * 53 + 17) % 100) / 100,
    r: 28 + (i % 5) * 14,
    sp: 0.3 + (i % 4) * 0.15,
    ph: i * 1.1
  }));
  const eqPeaks = new Float32Array(32);

  function colRgba(a) {
    const rgb = isLightBg ? '9,10,12' : beatColor;
    const boost = isLightBg ? a * 1.38 : a;
    return `rgba(${rgb},${Math.max(0, Math.min(1, boost)).toFixed(3)})`;
  }

  function drawPulse(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : (0.06 + Math.sin(t * 1.6) * 0.03);
    const cx = W * 0.5, cy = H * 0.46;
    const halo = g.createRadialGradient(cx, cy, 10, cx, cy, 170 + b * 180);
    halo.addColorStop(0, colRgba((isLightBg ? 0.08 : 0.16) * (0.4 + b * 1.4)));
    halo.addColorStop(1, 'transparent');
    g.fillStyle = halo;
    g.fillRect(0, 0, W, H);
    for (let r = 0; r < 4; r++) {
      const baseR = 68 + r * 56 + b * (38 + r * 14);
      g.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.12; a += 0.16) {
        const wob = Math.sin(a * 3 + t * 1.8 + r) * (4 + b * 18) + Math.cos(a * 2 - t * 1.2) * 4;
        const x = cx + Math.cos(a) * (baseR + wob);
        const y = cy + Math.sin(a) * (baseR * 1.18 + wob);
        a === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.closePath();
      g.strokeStyle = colRgba((isLightBg ? 0.22 : 0.20) - r * 0.035);
      g.lineWidth = 1.1 + b * 1.6;
      g.stroke();
    }
  }

  // 1. Sonar: orbital dashed arcs + rotating sweep + beat-synced pings
  function drawSonar(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.05;
    const cx = W * 0.5, cy = H * 0.48;
    const sweepA = t * 1.15;
    // Soft sweep cone
    const cone = g.createRadialGradient(cx, cy, 20, cx, cy, 290);
    cone.addColorStop(0, colRgba(0.02));
    cone.addColorStop(1, colRgba(0.08 + b * 0.12));
    g.save();
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 300, sweepA - 0.55, sweepA);
    g.closePath();
    g.fillStyle = cone;
    g.fill();
    g.restore();

    for (let r = 0; r < 5; r++) {
      const rad = 58 + r * 52 + b * (10 + r * 4);
      const start = t * (r % 2 ? -0.4 : 0.5) + r * 1.3;
      g.beginPath();
      g.setLineDash([12 + r * 4, 10 + r * 2]);
      g.arc(cx, cy, rad, start, start + Math.PI * 1.45);
      g.strokeStyle = colRgba((isLightBg ? 0.22 : 0.20) - r * 0.025);
      g.lineWidth = 1.1 + b * 1.2;
      g.stroke();
    }
    g.setLineDash([]);
    for (let i = 0; i < 12; i++) {
      const a = i * (Math.PI * 2 / 12) + t * 0.22;
      const rad = 84 + (i % 4) * 52 + b * 16;
      const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
      g.beginPath();
      g.arc(px, py, 2 + b * 3.2, 0, Math.PI * 2);
      g.fillStyle = colRgba(0.18 + b * 0.35);
      g.fill();
    }
  }

  // 2. Speedlines (F1): radial velocity streaks outside center + side RPM telemetry
  function drawSpeedlines(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const cx = W * 0.5, cy = H * 0.44;
    g.lineCap = 'round';
    for (let i = 0; i < 32; i++) {
      const ang = (i / 32) * Math.PI * 2 + Math.sin(t * 0.3 + i) * 0.04;
      const travel = ((t * (1.4 + b * 1.8) + i * 0.37) % 1);
      const r1 = 115 + travel * 190;
      const r2 = r1 + 22 + b * 48;
      g.beginPath();
      g.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1 * 1.28);
      g.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2 * 1.28);
      g.strokeStyle = colRgba((1 - travel) * (isLightBg ? 0.24 : 0.22 + b * 0.16));
      g.lineWidth = 1 + b * 1.4;
      g.stroke();
    }
    // Side RPM telemetry ticks (bright lime/white flash on beat)
    const ticks = 24;
    for (let i = 0; i < ticks; i++) {
      const y = 72 + i * ((H - 144) / ticks);
      const active = Math.sin(t * 4.5 - i * 0.35) * 0.5 + 0.5;
      const len = 6 + active * (8 + b * 24);
      g.fillStyle = b > 0.45 && i % 3 === 0
        ? `rgba(183,255,0,${0.38 + b * 0.45})`
        : colRgba(0.16 + active * (0.18 + b * 0.34));
      g.fillRect(6, y, len, 2.5);
      g.fillRect(W - 6 - len, y, len, 2.5);
    }
    // Bottom F1 telemetry pulse bar above Now Playing
    const bars = 26;
    const bw = (W - 44) / bars;
    for (let i = 0; i < bars; i++) {
      const v = Math.abs(Math.sin(t * 4.2 + i * 0.42));
      const bh = 2 + v * (6 + b * 26);
      g.fillStyle = `rgba(183,255,0,${0.16 + b * 0.32})`;
      g.fillRect(22 + i * bw, H - 46 - bh, Math.max(2, bw - 4), bh);
    }
  }

  // 3. Spotlight (Crown / Actor): twin stage light cones + floating dust motes
  function drawSpotlight(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const sway1 = Math.sin(t * 0.9) * 55;
    const sway2 = Math.cos(t * 0.75) * 55;
    const cones = [
      { sx: W * 0.18, ex: W * 0.55 + sway1, w: 120 + b * 45 },
      { sx: W * 0.82, ex: W * 0.45 + sway2, w: 110 + b * 45 }
    ];
    for (const c of cones) {
      const gr = g.createLinearGradient(c.sx, 0, c.ex, H * 0.85);
      gr.addColorStop(0, colRgba((isLightBg ? 0.12 : 0.18) + b * 0.16));
      gr.addColorStop(1, 'transparent');
      g.beginPath();
      g.moveTo(c.sx - 18, 0);
      g.lineTo(c.sx + 18, 0);
      g.lineTo(c.ex + c.w, H);
      g.lineTo(c.ex - c.w, H);
      g.closePath();
      g.fillStyle = gr;
      g.fill();
    }
    // Dust motes in light beams
    for (let i = 0; i < 16; i++) {
      const x = ((i * 61 + Math.sin(t * 0.6 + i) * 28) % W + W) % W;
      const y = ((i * 89 - t * 22 * (1 + (i % 3) * 0.4)) % H + H) % H;
      g.beginPath();
      g.arc(x, y, 1.3 + b * 1.8, 0, Math.PI * 2);
      g.fillStyle = colRgba(0.18 + b * 0.25);
      g.fill();
    }
  }

  // 4. Horizon (Daylight / Night / Propionate): layered oscilloscope waves + night stars
  function drawHorizon(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    if (trackName === 'night') {
      for (let i = 0; i < 18; i++) {
        const sx = (i * 83 + 29) % (W - 40) + 20;
        const sy = (i * 47 + 64) % (H * 0.45) + 40;
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.8 + i * 1.4));
        g.beginPath();
        g.arc(sx, sy, 1 + tw * (1 + b * 2), 0, Math.PI * 2);
        g.fillStyle = colRgba(0.16 + tw * 0.28);
        g.fill();
      }
    }
    const baseYs = [H * 0.73, H * 0.77, H * 0.81];
    for (let l = 0; l < 3; l++) {
      g.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const env = Math.sin((x / W) * Math.PI);
        const y = baseYs[l] + Math.sin(x * 0.02 + t * (2.6 + l * 0.6) + l * 1.2) * (10 + b * 82) * env
          + Math.cos(x * 0.036 - t * 1.9) * (6 + b * 28) * env;
        x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.strokeStyle = colRgba((isLightBg ? 0.30 : 0.28) + b * 0.36 - l * 0.06);
      g.lineWidth = 1.4 + b * 2.6;
      g.stroke();
    }
    // Beat-synced horizon spectrum ticks
    const ticks = 36;
    const tw = (W - 36) / ticks;
    for (let i = 0; i < ticks; i++) {
      const env = Math.sin(((i + 0.5) / ticks) * Math.PI);
      const amp = Math.abs(Math.sin(t * 4.5 + i * 0.45)) * env;
      const h = 2 + amp * (8 + b * 36);
      g.fillStyle = colRgba(0.14 + b * 0.34);
      g.fillRect(18 + i * tw, H * 0.77 - h * 0.5, Math.max(2, tw - 3), h);
    }
  }

  // 5. Seismic (DeadAgain / GiveItAll / StageFull): side seismograph + shockwave ring
  function drawSeismic(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    for (const side of [-1, 1]) {
      g.beginPath();
      const baseX = side === -1 ? 18 : W - 18;
      for (let y = 70; y <= H - 70; y += 10) {
        const jag = (Math.sin(y * 0.14 + t * 8) * Math.cos(y * 0.05 - t * 3)) * (5 + b * 26);
        const x = baseX + side * Math.abs(jag);
        y === 70 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.strokeStyle = colRgba(isLightBg ? 0.24 : 0.26);
      g.lineWidth = 1.3 + b * 1.2;
      g.stroke();
    }
    if (b > 0.18) {
      const r = 90 + (1 - b) * 190;
      g.beginPath();
      g.ellipse(W * 0.5, H * 0.48, r, r * 1.28, 0, 0, Math.PI * 2);
      g.strokeStyle = colRgba(b * 0.28);
      g.lineWidth = 1.5 + b * 2;
      g.stroke();
    }
  }

  // 6. Bokeh (Amok / Young): soft drifting audio spheres
  function drawBokeh(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.05;
    for (const d of bokehDots) {
      const x = ((d.x * W + Math.sin(t * d.sp + d.ph) * 28) % W + W) % W;
      const y = ((d.y * H + Math.cos(t * d.sp * 0.8 + d.ph) * 32) % H + H) % H;
      const rad = d.r * (0.9 + b * 0.48);
      const gr = g.createRadialGradient(x, y, rad * 0.1, x, y, rad);
      gr.addColorStop(0, colRgba((isLightBg ? 0.10 : 0.14) + b * 0.12));
      gr.addColorStop(0.7, colRgba(0.04 + b * 0.06));
      gr.addColorStop(1, 'transparent');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, rad, 0, Math.PI * 2);
      g.fill();
    }
  }

  // 7. Equalizer (Domino / Maxim): symmetric top/bottom peak-hold bars
  function drawEqualizer(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const n = 32;
    const bw = (W - 40) / n;
    for (let i = 0; i < n; i++) {
      const distMid = 1 - Math.abs(i - n / 2) / (n / 2);
      const v = (Math.abs(Math.sin(t * 4.2 + i * 0.5)) * 0.6 + Math.abs(Math.cos(t * 2.7 - i * 0.3)) * 0.4) * (0.45 + 0.55 * distMid);
      const bh = 2 + v * (6 + b * 24);
      eqPeaks[i] = Math.max(eqPeaks[i] - 0.55, bh + 3);
      const x = 20 + i * bw;
      g.fillStyle = colRgba(isLightBg ? 0.16 : 0.14 + b * 0.14);
      g.fillRect(x, H - 14 - bh, Math.max(2, bw - 3), bh);
      g.fillRect(x, 12, Math.max(2, bw - 3), bh * 0.55);
      // Peak-hold dot
      g.fillStyle = colRgba(isLightBg ? 0.28 : 0.34);
      g.fillRect(x, H - 14 - eqPeaks[i], Math.max(2, bw - 3), 2);
    }
  }

  // 8. Kaleido (Rush / LetItHappen): nested rotating geometric diamonds
  function drawKaleido(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.05;
    const cx = W * 0.5, cy = H * 0.48;
    for (let k = 0; k < 4; k++) {
      const r = 90 + k * 56 + b * (24 + k * 10);
      const rot = t * (k % 2 ? -0.45 : 0.55) + k * 0.38 + b * 0.22;
      g.save();
      g.translate(cx, cy);
      g.rotate(rot);
      g.beginPath();
      const sides = k % 2 === 0 ? 4 : 6;
      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * Math.PI * 2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r * 1.15;
        s === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
      }
      g.closePath();
      g.strokeStyle = colRgba((isLightBg ? 0.22 : 0.22) - k * 0.035);
      g.lineWidth = 1.2 + b * 1.4;
      g.stroke();
      g.restore();
    }
  }

  // 9. Radar (Bunker / Denis): tactical grid + blips + crosshairs
  function drawRadar(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.05;
    const cx = W * 0.5, cy = H * 0.48;
    // Crosshair lines (broken in center so text stays clean)
    g.strokeStyle = colRgba(isLightBg ? 0.14 : 0.15);
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(cx, 54); g.lineTo(cx, cy - 130);
    g.moveTo(cx, cy + 130); g.lineTo(cx, H - 54);
    g.moveTo(16, cy); g.lineTo(cx - 110, cy);
    g.moveTo(cx + 110, cy); g.lineTo(W - 16, cy);
    g.stroke();

    for (let r = 1; r <= 3; r++) {
      g.beginPath();
      g.setLineDash([4, 8]);
      g.arc(cx, cy, 75 * r + b * 12, 0, Math.PI * 2);
      g.strokeStyle = colRgba((isLightBg ? 0.20 : 0.20) - r * 0.03);
      g.stroke();
    }
    g.setLineDash([]);
    // Rotating scanner line
    const sa = t * 1.4;
    g.beginPath();
    g.moveTo(cx + Math.cos(sa) * 75, cy + Math.sin(sa) * 75);
    g.lineTo(cx + Math.cos(sa) * (230 + b * 30), cy + Math.sin(sa) * (230 + b * 30));
    g.strokeStyle = colRgba(0.28 + b * 0.3);
    g.lineWidth = 1.5;
    g.stroke();
    // Target blips
    for (let i = 0; i < 6; i++) {
      const ba = i * 1.05 + 0.4;
      const br = 110 + (i % 3) * 48;
      const ping = Math.max(0, 1 - (((sa - ba) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)) / 2.2);
      g.beginPath();
      g.arc(cx + Math.cos(ba) * br, cy + Math.sin(ba) * br, 2.5 + ping * (3 + b * 4), 0, Math.PI * 2);
      g.fillStyle = colRgba(0.12 + ping * (0.35 + b * 0.3));
      g.fill();
    }
  }

  // 10. Vice City / GTA 6 (Leonida): sunset scan sun, ocean shimmer & swaying palm silhouettes
  function drawViceCity(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const sunX = W * 0.5, sunY = H * 0.52, sunR = 116 + b * 22;
    const sunGrad = g.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
    sunGrad.addColorStop(0, 'rgba(255, 224, 102, 0.36)');
    sunGrad.addColorStop(0.55, 'rgba(255, 45, 149, 0.28)');
    sunGrad.addColorStop(1, 'rgba(44, 245, 255, 0.08)');
    g.save();
    g.beginPath();
    g.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    g.clip();
    g.fillStyle = sunGrad;
    g.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);
    // Retro sunset scan cutouts
    g.fillStyle = 'rgba(14,19,58,0.45)';
    for (let y = sunY + 8; y < sunY + sunR; y += 14) {
      const h = 2 + ((y - sunY) / sunR) * 7;
      g.fillRect(sunX - sunR, y, sunR * 2, h);
    }
    g.restore();

    // Ocean shimmer lines below horizon
    for (let i = 0; i < 10; i++) {
      const y = H * 0.66 + i * 16;
      const w = (140 - i * 8) * (0.7 + Math.sin(t * 2.4 + i) * 0.25 + b * 0.45);
      g.fillStyle = i % 2 === 0 ? `rgba(255,45,149,${0.16 + b * 0.22})` : `rgba(44,245,255,${0.14 + b * 0.22})`;
      g.fillRect(sunX - w * 0.5, y, w, 2);
    }

    // Palm silhouettes framing bottom left & right
    const sway = Math.sin(t * 1.1) * (4 + b * 9);
    const drawPalm = (bx, dir) => {
      g.save();
      g.strokeStyle = 'rgba(9,10,12,0.58)';
      g.lineCap = 'round';
      for (let f = 0; f < 5; f++) {
        const ang = (-0.8 + f * 0.38) * dir + sway * 0.012;
        g.lineWidth = 3.2;
        g.beginPath();
        g.moveTo(bx, H - 10);
        g.quadraticCurveTo(bx + Math.cos(ang) * 44 * dir, H - 68, bx + Math.cos(ang) * 86 * dir, H - 52 + f * 8);
        g.stroke();
      }
      g.restore();
    };
    drawPalm(14, 1);
    drawPalm(W - 14, -1);

    // Floating Miami neon motes
    for (let i = 0; i < 14; i++) {
      const px = ((i * 67 + Math.sin(t * 0.7 + i) * 22) % W + W) % W;
      const py = ((i * 83 - t * 18) % H + H) % H;
      g.beginPath();
      g.arc(px, py, 1.4 + b * 2.2, 0, Math.PI * 2);
      g.fillStyle = i % 2 === 0 ? `rgba(44,245,255,${0.24 + b * 0.35})` : `rgba(255,45,149,${0.24 + b * 0.35})`;
      g.fill();
    }
  }

  // 11. Slow-Mo Cinema (Pinterest 26.12 / Night Tower Beacon / Flash & Fog)
  function drawSlowMo(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    // Crimson aviation beacon glow in upper-right distance
    const bx = W * 0.78 + Math.sin(t * 0.25) * 8;
    const by = H * 0.24 + Math.cos(t * 0.2) * 6;
    const beaconR = 95 + b * 110;
    const beacon = g.createRadialGradient(bx, by, 2, bx, by, beaconR);
    beacon.addColorStop(0, `rgba(255,30,45,${0.32 + b * 0.45})`);
    beacon.addColorStop(0.35, `rgba(225,6,30,${0.12 + b * 0.20})`);
    beacon.addColorStop(1, 'transparent');
    g.fillStyle = beacon;
    g.fillRect(0, 0, W, H);

    // Cool cyan on-camera flash rim on bottom-left
    const flash = g.createRadialGradient(W * 0.15, H * 0.85, 10, W * 0.15, H * 0.85, 180 + b * 70);
    flash.addColorStop(0, `rgba(44,245,255,${0.08 + b * 0.14})`);
    flash.addColorStop(1, 'transparent');
    g.fillStyle = flash;
    g.fillRect(0, 0, W, H);

    // 1px corner technical crosshairs (+)
    g.strokeStyle = `rgba(255,255,255,${0.18 + b * 0.18})`;
    g.lineWidth = 1;
    for (const [cx, cy] of [[24, 72], [W - 24, 72], [24, H - 56], [W - 24, H - 56]]) {
      g.beginPath();
      g.moveTo(cx - 5, cy); g.lineTo(cx + 5, cy);
      g.moveTo(cx, cy - 5); g.lineTo(cx, cy + 5);
      g.stroke();
    }

    // Slow-drifting 35mm mist motes
    for (let i = 0; i < 16; i++) {
      const px = ((i * 71 + t * (6 + (i % 3) * 2)) % W + W) % W;
      const py = ((i * 97 + Math.sin(t * 0.35 + i) * 18) % H + H) % H;
      g.beginPath();
      g.arc(px, py, 1.1 + (i % 2) * 0.6 + b * 1.4, 0, Math.PI * 2);
      g.fillStyle = i % 4 === 0 ? `rgba(255,30,45,${0.25 + b * 0.35})` : `rgba(255,255,255,${0.12 + b * 0.22})`;
      g.fill();
    }
  }

  // 12. Eclipse (ptrn board: dark moon + crimson corona + vertical beam)
  function drawEclipse(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const cx = W * 0.5, cy = H * 0.44, r = 96 + b * 24;
    const corona = g.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.9);
    corona.addColorStop(0, `rgba(255,48,32,${0.32 + b * 0.42})`);
    corona.addColorStop(0.5, `rgba(255,150,40,${0.12 + b * 0.2})`);
    corona.addColorStop(1, 'transparent');
    g.fillStyle = corona;
    g.fillRect(0, 0, W, H);
    // Vertical eclipse beam
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'transparent');
    bg.addColorStop(0.5, `rgba(255,175,80,${0.22 + b * 0.36})`);
    bg.addColorStop(1, 'transparent');
    g.fillStyle = bg;
    g.fillRect(cx - 1.5, 0, 3, H);
    // Dark moon disc
    g.beginPath();
    g.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
    g.fillStyle = 'rgba(5,5,8,0.86)';
    g.fill();
  }

  // 13. Nebula (ptrn board: deep violet & amber storm clouds)
  function drawNebula(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const puffs = [
      { x: 0.25, y: 0.75, r: 160, c: `rgba(109,40,217,${0.22 + b * 0.26})` },
      { x: 0.72, y: 0.78, r: 170, c: `rgba(255,107,0,${0.16 + b * 0.24})` },
      { x: 0.50, y: 0.65, r: 190, c: `rgba(190,24,93,${0.14 + b * 0.20})` }
    ];
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      const px = p.x * W + Math.sin(t * 0.5 + i * 2) * 24;
      const py = p.y * H + Math.cos(t * 0.4 + i) * 18;
      const rad = p.r * (0.95 + b * 0.35);
      const gr = g.createRadialGradient(px, py, 10, px, py, rad);
      gr.addColorStop(0, p.c);
      gr.addColorStop(1, 'transparent');
      g.fillStyle = gr;
      g.fillRect(0, 0, W, H);
    }
  }

  // 14. Prism (type26.12 Forget me not: diagonal glass refraction beams)
  function drawPrism(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    for (let i = 0; i < 5; i++) {
      const x = ((i * 95 + t * 28) % (W + 140)) - 70;
      const w = 36 + b * 34;
      const gr = g.createLinearGradient(x, 0, x + w, H);
      gr.addColorStop(0, 'transparent');
      gr.addColorStop(0.5, colRgba((isLightBg ? 0.14 : 0.16) + b * 0.18));
      gr.addColorStop(1, 'transparent');
      g.save();
      g.transform(1, 0, -0.28, 1, 0, 0);
      g.fillStyle = gr;
      g.fillRect(x, 0, w, H);
      g.restore();
    }
  }

  // 15. CRT (26.12 scanlines + RGB glitch bars on kick)
  function drawCRT(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.05;
    g.fillStyle = colRgba(isLightBg ? 0.06 : 0.08);
    for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 1);
    const bars = Math.floor(2 + b * 7);
    for (let i = 0; i < bars; i++) {
      const y = ((Math.sin(t * 6.3 + i * 2.1) * 0.5 + 0.5) * H);
      const h = 2 + b * 8;
      g.fillStyle = i % 2 === 0 ? `rgba(44,245,255,${0.12 + b * 0.25})` : `rgba(255,45,149,${0.12 + b * 0.25})`;
      g.fillRect(0, y, W, h);
    }
  }

  // 16. Riso (ptrn cat: diagonal risograph hatch bands)
  function drawRiso(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    g.strokeStyle = colRgba((isLightBg ? 0.14 : 0.14) + b * 0.18);
    g.lineWidth = 1.2 + b * 1.4;
    const gap = 26 - Math.floor(b * 6);
    for (let d = -H; d < W + H; d += gap) {
      g.beginPath();
      g.moveTo(d, 0);
      g.lineTo(d - H * 0.35, H);
      g.stroke();
    }
  }

  // 17. Kinetic (architectural coordinate grid + pulsing + markers)
  function drawKinetic(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.05;
    const step = 64;
    const ox = (t * 14) % step, oy = (t * 10) % step;
    g.strokeStyle = colRgba((isLightBg ? 0.14 : 0.12) + b * 0.16);
    g.lineWidth = 1;
    for (let x = ox; x < W; x += step) {
      for (let y = oy; y < H; y += step) {
        const sz = 3 + b * 5;
        g.beginPath();
        g.moveTo(x - sz, y); g.lineTo(x + sz, y);
        g.moveTo(x, y - sz); g.lineTo(x, y + sz);
        g.stroke();
      }
    }
  }

  // 18. Boss Shockwave + Tilted Crown Orbit Sprite (Slide 10: -24deg orbit around the crown)
  function drawBossShock(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const cx = W * 0.5, cy = H * 0.49;
    const bot = g.createLinearGradient(0, H * 0.55, 0, H);
    bot.addColorStop(0, 'transparent');
    bot.addColorStop(1, `rgba(255,30,45,${0.18 + b * 0.42})`);
    g.fillStyle = bot;
    g.fillRect(0, H * 0.55, W, H * 0.45);

    // Tilted 3D elliptical orbit matching the crown's drawn ring (-24 deg)
    g.save();
    g.translate(cx, cy);
    g.rotate(0.39); // ~ +22 deg matching the crown's jagged ring
    const rx = 148 + b * 14, ry = 44 + b * 8;
    g.beginPath();
    g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    g.strokeStyle = `rgba(255,48,48,${0.28 + b * 0.48})`;
    g.lineWidth = 1.4 + b * 2.2;
    g.stroke();

    // Glowing comet sprite & trailing shards orbiting around the crown on the beat
    const orbAng = t * 2.1;
    for (let s = 0; s < 14; s++) {
      const a = orbAng - s * 0.14;
      const sx = Math.cos(a) * rx;
      const sy = Math.sin(a) * ry;
      const fade = 1 - s / 14;
      g.beginPath();
      g.arc(sx, sy, (s === 0 ? 4.2 : 2.6 * fade) + b * 3.0 * fade, 0, Math.PI * 2);
      g.fillStyle = s === 0
        ? `rgba(255,255,255,${0.85 + b * 0.15})`
        : `rgba(255,${120 + Math.floor(fade * 100)},60,${fade * (0.45 + b * 0.45)})`;
      g.fill();
    }
    // Opposite counter-orbiting crimson shard
    const a2 = orbAng + Math.PI;
    g.beginPath();
    g.arc(Math.cos(a2) * rx, Math.sin(a2) * ry, 3.2 + b * 2.8, 0, Math.PI * 2);
    g.fillStyle = `rgba(255,214,74,${0.75 + b * 0.25})`;
    g.fill();
    g.restore();

    // Expanding fiery shock rings on kick
    for (let k = 0; k < 2; k++) {
      const r = 75 + ((t * 95 + k * 120) % 220) + b * 24;
      const alpha = Math.max(0, (1 - (r - 75) / 220) * (0.24 + b * 0.40));
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.strokeStyle = k === 0 ? `rgba(255,206,74,${alpha})` : `rgba(255,36,48,${alpha})`;
      g.lineWidth = 1.3 + b * 2.0;
      g.stroke();
    }
  }

  // 19. Cover Vinyl Orbit Sprite (Slide 2: +34deg glowing lime/cyan orbit sprites around vinyl)
  function drawCoverOrbit(bass) {
    g.clearRect(0, 0, W, H);
    const b = bass > 0.01 ? bass : 0.06;
    const cx = W * 0.5, cy = H * 0.53;
    g.save();
    g.translate(cx, cy);
    g.rotate(0.59); // ~ +34 deg matching cover_2026.jpg vinyl rings
    for (let r = 0; r < 2; r++) {
      const rx = 128 + r * 34 + b * 12;
      const ry = 46 + r * 14 + b * 6;
      g.beginPath();
      g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      g.strokeStyle = r === 0 ? `rgba(183,255,0,${0.26 + b * 0.45})` : `rgba(44,245,255,${0.20 + b * 0.38})`;
      g.lineWidth = 1.2 + b * 1.8;
      g.stroke();

      const baseA = t * (r === 0 ? 1.9 : -1.5) + r * 2.1;
      for (let s = 0; s < 10; s++) {
        const a = baseA - s * 0.14;
        const fade = 1 - s / 10;
        g.beginPath();
        g.arc(Math.cos(a) * rx, Math.sin(a) * ry, (s === 0 ? 3.8 : 2.2 * fade) + b * 2.6 * fade, 0, Math.PI * 2);
        g.fillStyle = r === 0
          ? `rgba(183,255,0,${fade * (0.5 + b * 0.48)})`
          : `rgba(44,245,255,${fade * (0.45 + b * 0.48)})`;
        g.fill();
      }
    }
    g.restore();
  }

  const BG_MODES = new Set(['pulse', 'sonar', 'speedlines', 'spotlight', 'horizon', 'seismic', 'bokeh', 'equalizer', 'kaleido', 'radar', 'vicecity', 'slowmo', 'eclipse', 'nebula', 'prism', 'crt', 'riso', 'kinetic', 'bossshock', 'coverorbit']);

  function frame() {
    const bass = AudioDirector.getBassEnergy();
    t += 0.012 + bass * 0.028;
    if (stageEl) stageEl.style.setProperty('--beat', (bass * 1.6).toFixed(3));
    if (mode === 'vortex') drawVortex(bass);
    else if (mode === 'halftone') drawHalftone(bass);
    else if (mode === 'rainbow') drawRainbow(bass);
    else if (mode === 'moire') drawMoire(bass);
    else if (mode === 'vicecity') drawViceCity(bass);
    else if (mode === 'slowmo') drawSlowMo(bass);
    else if (mode === 'eclipse') drawEclipse(bass);
    else if (mode === 'bossshock') drawBossShock(bass);
    else if (mode === 'coverorbit') drawCoverOrbit(bass);
    else if (mode === 'nebula') drawNebula(bass);
    else if (mode === 'prism') drawPrism(bass);
    else if (mode === 'crt') drawCRT(bass);
    else if (mode === 'riso') drawRiso(bass);
    else if (mode === 'kinetic') drawKinetic(bass);
    else if (mode === 'sonar') drawSonar(bass);
    else if (mode === 'speedlines') drawSpeedlines(bass);
    else if (mode === 'spotlight') drawSpotlight(bass);
    else if (mode === 'horizon') drawHorizon(bass);
    else if (mode === 'seismic') drawSeismic(bass);
    else if (mode === 'bokeh') drawBokeh(bass);
    else if (mode === 'equalizer') drawEqualizer(bass);
    else if (mode === 'kaleido') drawKaleido(bass);
    else if (mode === 'radar') drawRadar(bass);
    else if (mode === 'pulse') drawPulse(bass);
    else g.clearRect(0, 0, W, H);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    setMode: (m, ambStr, lightFlag, trk) => {
      mode = m || 'pulse';
      isLightBg = !!lightFlag;
      trackName = trk || 'parallel';
      canvas.style.zIndex = BG_MODES.has(mode) ? '7' : '3';
      const match = (ambStr || '').match(/rgba?\((\d+\s*,\s*\d+\s*,\s*\d+)/);
      beatColor = match ? match[1] : '183,255,0';
    }
  };
})();

/* ==========================================================================
   1080x1920 26.12 TYPOGRAPHIC ART POSTER PNG EXPORTER
   ========================================================================== */
function exportHeroPNG(heroId) {
  const h = HERO_CARDS[heroId];
  if (!h) return;
  const W = 1080, H = 1920;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');

  const isLight = !!h.light;
  const ink = isLight ? '#090a0c' : '#f4f3ee';
  const muted = isLight ? 'rgba(9,10,12,0.62)' : 'rgba(244,243,238,0.65)';

  // Base poster paper / obsidian
  g.fillStyle = h.bgHex || '#060708';
  g.fillRect(0, 0, W, H);

  // Subtle signature 26.12 graphic background per hero
  if (h.fx === 'halftone') {
    for (let y = 180; y < 1200; y += 22) {
      for (let x = 20; x < W; x += 22) {
        const wave = Math.sin(x * 0.008) * 140 + Math.cos(x * 0.004) * 70;
        const d = (y - 680 + (x - W * 0.5) * 0.35) + wave;
        let col = null, r = 0;
        if (d > -340 && d < -110) { col = '#b81116'; r = 6; }
        else if (d >= -110 && d < 30) { col = '#e83414'; r = 7.5; }
        else if (d >= 30 && d < 120) { col = '#ff7b1c'; r = 8.5; }
        else if (d >= 120 && d < 175) { col = '#ffce4a'; r = 7.5; }
        if (col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      }
    }
  } else if (h.fx === 'moire') {
    g.lineWidth = 2.5;
    for (let r = 40; r < 900; r += 26) {
      g.strokeStyle = 'rgba(255,48,40,0.28)'; g.beginPath(); g.arc(470, 680, r, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = 'rgba(44,245,255,0.28)'; g.beginPath(); g.arc(490, 680, r, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = 'rgba(240,242,248,0.18)'; g.beginPath(); g.arc(620, 860, r, 0, Math.PI * 2); g.stroke();
    }
  } else if (h.fx === 'vortex') {
    for (let i = 0; i < 420; i++) {
      const r = 60 + Math.pow(i / 420, 0.85) * 620;
      const a = (i * 2.39996) % (Math.PI * 2);
      g.strokeStyle = `rgba(240,242,248,${0.18 + (i % 50) / 80})`;
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(540 + Math.cos(a) * r, 720 + Math.sin(a) * r * 1.1);
      g.lineTo(540 + Math.cos(a + 0.08) * r, 720 + Math.sin(a + 0.08) * r * 1.1);
      g.stroke();
    }
  } else if (isLight) {
    const gr = g.createRadialGradient(720, 560, 40, 720, 560, 520);
    gr.addColorStop(0, 'rgba(29,59,255,0.24)');
    gr.addColorStop(1, 'transparent');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  } else {
    g.fillStyle = 'rgba(183,255,0,0.12)';
    for (let y = 160; y < 1100; y += 36) {
      for (let x = 40; x < W - 40; x += 36) { g.fillRect(x, y, 3, 3); }
    }
  }

  // Co-brand header: Яндекс Лавка (#00ADFF) x Яндекс Про (#FFCC00)
  g.fillStyle = '#00ADFF';
  roundRect(g, 76, 86, 232, 54, 27);
  g.fill();
  g.fillStyle = '#ffffff';
  g.font = '700 26px "Golos Text", sans-serif';
  g.fillText('♥  Яндекс Лавка', 98, 122);

  g.fillStyle = muted;
  g.font = '700 24px "JetBrains Mono", monospace';
  g.fillText('×', 324, 122);

  g.fillStyle = '#FFCC00';
  roundRect(g, 354, 86, 224, 54, 27);
  g.fill();
  g.fillStyle = '#090a0c';
  g.font = '800 26px "Golos Text", sans-serif';
  g.fillText('П  Яндекс Про', 376, 122);

  g.fillStyle = muted;
  g.font = '700 22px "JetBrains Mono", monospace';
  g.textAlign = 'right';
  g.fillText('QA • 2026', W - 76, 122);
  g.textAlign = 'left';

  g.strokeStyle = isLight ? 'rgba(9,10,12,0.22)' : 'rgba(255,255,255,0.22)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(76, 166); g.lineTo(W - 76, 166); g.stroke();

  // Trophy Badge Pill
  g.fillStyle = h.color;
  roundRect(g, 76, 408, 490, 52, 26);
  g.fill();
  g.fillStyle = '#090a0c';
  g.font = '700 22px "JetBrains Mono", monospace';
  g.fillText(h.badge, 102, 442);

  // Giant hero number with chromatic offset
  g.font = '900 370px "Sofia Sans Extra Condensed", sans-serif';
  g.fillStyle = isLight ? 'rgba(0,173,255,0.42)' : 'rgba(0,173,255,0.45)';
  g.fillText(h.heroNum, 92, 810);
  g.fillStyle = isLight ? 'rgba(255,204,0,0.45)' : 'rgba(255,52,24,0.42)';
  g.fillText(h.heroNum, 64, 784);
  g.fillStyle = ink;
  g.fillText(h.heroNum, 76, 796);

  // Frosted Achievement Ribbon
  g.fillStyle = isLight ? 'rgba(9,10,12,0.08)' : 'rgba(255,255,255,0.14)';
  g.fillRect(76, 828, W - 152, 54);
  g.fillStyle = ink;
  g.font = '700 22px "JetBrains Mono", monospace';
  g.fillText(h.heroNumLabel, 96, 862);

  // Hero Name & honest Role
  g.fillStyle = ink;
  g.font = '900 118px "Sofia Sans Extra Condensed", sans-serif';
  g.fillText(h.name.toUpperCase(), 76, 1185);

  g.fillStyle = h.color;
  g.font = 'italic 700 44px "Cormorant Garamond", Georgia, serif';
  wrapText(g, h.role, 76, 1250, W - 152, 52);

  // Metrics strip
  g.strokeStyle = isLight ? 'rgba(9,10,12,0.22)' : 'rgba(255,255,255,0.22)';
  g.beginPath(); g.moveTo(76, 1345); g.lineTo(W - 76, 1345); g.stroke();
  g.beginPath(); g.moveTo(76, 1500); g.lineTo(W - 76, 1500); g.stroke();

  const colW = (W - 152) / 3;
  h.metrics.forEach(([v, l], i) => {
    const mx = 76 + i * colW;
    g.fillStyle = ink;
    g.font = '900 68px "Sofia Sans Extra Condensed", sans-serif';
    g.fillText(v, mx, 1425);
    g.fillStyle = muted;
    g.font = '500 24px "Golos Text", sans-serif';
    g.fillText(l, mx, 1470);
  });

  // Quote
  g.fillStyle = h.color;
  g.fillRect(76, 1555, 9, 120);
  g.fillStyle = ink;
  g.font = '700 34px "Golos Text", sans-serif';
  wrapText(g, h.quote, 108, 1598, W - 184, 46);

  // Footer
  g.fillStyle = muted;
  g.font = '600 22px "JetBrains Mono", monospace';
  g.fillText('ЛАВКА × ЯНДЕКС.ПРО', 76, 1825);
  g.fillStyle = h.color;
  g.textAlign = 'right';
  g.fillText(h.footer, W - 76, 1825);

  const a = document.createElement('a');
  a.download = `qa_2612_${h.id}.png`;
  a.href = c.toDataURL('image/png');
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r); g.closePath();
}

function wrapText(g, text, x, y, maxW, lh) {
  let line = '', cy = y;
  for (const w of text.split(' ')) {
    const test = line ? line + ' ' + w : w;
    if (g.measureText(test).width > maxW && line) { g.fillText(line, x, cy); line = w; cy += lh; }
    else line = test;
  }
  if (line) g.fillText(line, x, cy);
}

/* ==========================================================================
   MAIN STORIES CONTROLLER (45 SLIDES + IOS BOTTOM SHEET TOP-6 EXPLORER)
   ========================================================================== */
(function initApp() {
  const slidesEl = document.getElementById('slides');
  const dashBar = document.getElementById('dashBar');
  const stage = document.getElementById('stage');
  const shell = document.getElementById('shell');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnSound = document.getElementById('btnSound');
  const btnClean = document.getElementById('btnClean');
  const cleanNotice = document.getElementById('cleanNotice');
  const slideNumTag = document.getElementById('slideNumTag');
  const npPill = document.getElementById('npPill');
  const npText = document.getElementById('npText');
  const cueLeft = document.getElementById('cueLeft');
  const cueRight = document.getElementById('cueRight');
  const ndBloom = document.getElementById('ndBloom');
  const scrubber = document.getElementById('scrubber');
  const scrubLbl = document.getElementById('scrubLbl');
  const toast = document.getElementById('toast');

  // Bottom Sheet elements
  const sheetBackdrop = document.getElementById('sheetBackdrop');
  const detailSheet = document.getElementById('detailSheet');
  const sheetKicker = document.getElementById('sheetKicker');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetClose = document.getElementById('sheetClose');
  const sheetBody = document.getElementById('sheetBody');
  let sheetOpen = false;

  function renderSheetBars(rows) {
    const max = Math.max(...rows.map(r => r[1]), 1);
    return rows.map(([name, val, sub], idx) => `
      <div class="sh-bar-row">
        <div class="sh-bar-head">
          <span>0${idx + 1} ${name}${sub ? ` <small style="opacity:0.58;font-weight:500">• ${sub}</small>` : ''}</span>
          <span class="sh-bar-val">${val.toLocaleString('ru-RU')}</span>
        </div>
        <div class="sh-bar-track">
          <div class="sh-bar-fill" style="width:${Math.max(8, Math.round(val / max * 100))}%"></div>
        </div>
      </div>
    `).join('');
  }

  const SHEET_THEMES = {
    chat_tops: 'sh-theme-pop',
    receipt_tops: 'sh-theme-receipt',
    tracker_qa: 'sh-theme-cobalt',
    duty_closed: 'sh-theme-crimson',
    morning_night: 'sh-theme-paper',
    helpers_thanks: 'sh-theme-prism',
    tracker_queues: 'sh-theme-chaos'
  };

  function clearSheetTheme() {
    detailSheet.className = 'detail-sheet' + (sheetOpen ? ' open' : '');
    detailSheet.style.removeProperty('--sh-bg');
    detailSheet.style.removeProperty('--sh-accent');
    detailSheet.style.removeProperty('--sh-accent2');
    detailSheet.style.removeProperty('--sh-border');
  }

  function showSheet(kicker, title, bodyHtml, themeCls, customVars) {
    clearSheetTheme();
    if (themeCls) themeCls.split(' ').forEach(c => c && detailSheet.classList.add(c));
    if (customVars) {
      Object.entries(customVars).forEach(([k, v]) => detailSheet.style.setProperty(k, v));
    }
    sheetKicker.textContent = kicker;
    sheetTitle.textContent = title;
    sheetBody.innerHTML = bodyHtml;
    sheetBody.scrollTop = 0;
    sheetOpen = true;
    sheetBackdrop.classList.add('open');
    detailSheet.classList.add('open');
    detailSheet.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    if (!sheetOpen) return;
    sheetOpen = false;
    sheetBackdrop.classList.remove('open');
    detailSheet.classList.remove('open');
    detailSheet.setAttribute('aria-hidden', 'true');
  }

  function renderReceiptSheetRows(rows) {
    return rows.map(([name, val, sub], idx) => `
      <div class="sh-rcp-row">
        <span>0${idx + 1} ${name.toUpperCase()}${sub ? ` (${sub})` : ''}</span>
        <strong>${val.toLocaleString('ru-RU')}</strong>
      </div>
    `).join('');
  }

  function openSheet(key) {
    const data = SHEETS[key];
    if (!data) return;
    const isReceipt = (key === 'receipt_tops');
    const tabsHtml = data.tabs.length > 1
      ? `<div class="sh-tabs">${data.tabs.map((t, idx) => `<button class="sh-tab ${idx === 0 ? 'active' : ''}" data-sh-tab="${t.id}">${t.label}</button>`).join('')}</div>`
      : '';
    const panelsHtml = data.tabs.map((t, idx) =>
      `<div class="sh-panel" data-sh-panel="${t.id}" style="display:${idx === 0 ? 'block' : 'none'}">${isReceipt ? renderReceiptSheetRows(t.rows) : renderSheetBars(t.rows)}</div>`
    ).join('');
    const noteHtml = data.note ? `<div class="sh-note">${data.note}</div>` : '';
    showSheet(data.kicker, data.title, tabsHtml + panelsHtml + noteHtml, SHEET_THEMES[key] || 'sh-theme-chaos');
  }

  function openWordSheet(word) {
    const rows = BUZZ_TOPS[word];
    if (!rows) return;
    const total = rows.reduce((acc, r) => acc + r[1], 0);
    const leader = rows[0];
    const pct = Math.round((leader[1] / Math.max(total, 1)) * 100);
    const bodyHtml = renderSheetBars(rows.map(([n, v], i) => [n, v, i === 0 ? `${pct}% всех упоминаний` : ''])) +
      `<div class="sh-note">Главный амбассадор слова «${word}» в 2026 году — <b>${leader[0]}</b> (${leader[1]} из ${total} упоминаний).</div>`;
    showSheet(`СЛОВАРЬ ГОДА • ${total} УПОМИНАНИЙ`, `Кто чаще всех писал «${word}»`, bodyHtml, 'sh-theme-chaos');
  }

  function openDossierSheet(heroId) {
    const h = HERO_CARDS[heroId];
    if (!h || !h.dossier) return;
    const d = h.dossier;
    const avaFile = `assets/hero_${heroId}.jpg`;
    const heroBanner = `
      <div class="sh-hero-hdr">
        <img class="sh-hero-ava" src="${avaFile}" alt="${h.name}" />
        <div>
          <div style="font-weight:800;font-size:13.5px">${h.role}</div>
          <div style="font-family:var(--font-mono);font-size:10px;opacity:0.72;margin-top:2px">${h.footer}</div>
        </div>
      </div>
    `;
    const kvsHtml = `<div class="sh-kv-grid">${d.kvs.map(([v, l]) =>
      `<div class="sh-kv"><div class="sh-kv-v">${v}</div><div class="sh-kv-l">${l}</div></div>`
    ).join('')}</div>`;
    const metaHtml = `
      <div class="sh-bar-row" style="margin-bottom:8px">
        <div class="sh-bar-head" style="font-size:12px"><span style="opacity:0.65">Главный напарник</span><span>${d.partner}</span></div>
      </div>
      <div class="sh-bar-row" style="margin-bottom:10px">
        <div class="sh-bar-head" style="font-size:12px"><span style="opacity:0.65">Слова-маркеры</span><span style="text-align:right">${d.words}</span></div>
      </div>
    `;
    const noteHtml = `<div class="sh-note">${d.note}</div>`;
    const themeCls = h.light ? 'sh-light' : '';
    showSheet(`ЛИЧНОЕ ДОСЬЕ 2026 • ${h.badge}`, h.name, heroBanner + kvsHtml + metaHtml + noteHtml, themeCls, {
      '--sh-bg': h.bgHex,
      '--sh-accent': h.color,
      '--sh-accent2': h.color,
      '--sh-border': `${h.color}55`,
      '--sh-tab-fg': h.light ? '#fff' : '#090a0c'
    });
  }

  sheetClose.addEventListener('click', (e) => { e.stopPropagation(); closeSheet(); });
  sheetBackdrop.addEventListener('click', (e) => { e.stopPropagation(); closeSheet(); });
  detailSheet.addEventListener('click', (e) => {
    e.stopPropagation();
    const tabBtn = e.target.closest('[data-sh-tab]');
    if (tabBtn) {
      const id = tabBtn.getAttribute('data-sh-tab');
      detailSheet.querySelectorAll('[data-sh-tab]').forEach(b => b.classList.toggle('active', b === tabBtn));
      detailSheet.querySelectorAll('[data-sh-panel]').forEach(p => {
        p.style.display = p.getAttribute('data-sh-panel') === id ? 'block' : 'none';
      });
    }
  });

  function triggerNameDropBloom(e) {
    if (!ndBloom || !e) return;
    const rect = shell.getBoundingClientRect();
    const x = (e.clientX || (rect.left + rect.width / 2)) - rect.left;
    const y = (e.clientY || (rect.top + rect.height / 2)) - rect.top;
    ndBloom.style.left = x + 'px';
    ndBloom.style.top = y + 'px';
    ndBloom.classList.remove('fire');
    void ndBloom.offsetWidth;
    ndBloom.classList.add('fire');
  }

  const TOTAL = SLIDES.length;
  scrubber.max = TOTAL;

  const slideNodes = [];
  const dashes = [];

  SLIDES.forEach((s, i) => {
    const sec = document.createElement('section');
    sec.className = `slide ${s.world}${s.tr ? ' ' + s.tr : ''}`;
    if (s.art) sec.style.backgroundImage = `url('${s.art}')`;
    sec.innerHTML = s.html;
    slidesEl.appendChild(sec);
    slideNodes.push(sec);

    const d = document.createElement('div');
    d.className = 'dash';
    d.addEventListener('click', (e) => {
      e.stopPropagation();
      if (AudioDirector.autoEnableIfAllowed(SLIDES[i].track)) updateSoundUI();
      goTo(i);
    });
    dashBar.appendChild(d);
    dashes.push(d);
  });

  // Render charts on Slide 16
  const hChart = document.getElementById('chartHours');
  if (hChart) {
    const hData = [[8,60],[9,386],[10,1426],[11,1511],[12,1464],[13,1081],[14,1095],[15,1488],[16,867],[17,729],[18,353],[19,124]];
    const maxH = 1511;
    hChart.innerHTML = hData.map(([h,v]) =>
      `<div class="vb"><div class="vb-fill ${v>=1480?'peak':''}" style="height:${Math.max(8,Math.round(v/maxH*100))}%"></div><span class="vb-l">${h}</span></div>`
    ).join('');
  }
  const mChart = document.getElementById('chartMonths');
  if (mChart) {
    const mData = [['Апр',546],['Май',1373],['Июн',1059],['Июл',1082],['Авг',764],['Сен',975],['Окт',2208],['Ноя',2183],['Дек',520]];
    const maxM = 2208;
    mChart.innerHTML = mData.map(([m,v]) =>
      `<div class="vb"><div class="vb-fill ${v>=2100?'peak':''}" style="height:${Math.max(10,Math.round(v/maxM*100))}%"></div><span class="vb-l">${m}</span></div>`
    ).join('');
  }

  let cur = 0, interacted = false, cleanMode = false, cueTimer = null, toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function updateSoundUI() {
    const on = AudioDirector.isEnabled();
    btnSound.classList.toggle('on', on);
    btnSound.textContent = on ? '🔊' : '🔇';
    npPill.classList.toggle('playing', on);
  }

  function flashCue(dir, cx, cy) {
    const el = dir === 'right' ? cueRight : cueLeft;
    cueLeft.classList.remove('pop'); cueRight.classList.remove('pop');
    el.classList.add('pop');
    clearTimeout(cueTimer);
    cueTimer = setTimeout(() => el.classList.remove('pop'), 230);
    if (typeof cx === 'number' && typeof cy === 'number') {
      const rect = shell.getBoundingClientRect();
      const rip = document.createElement('div');
      rip.className = 'tap-ripple';
      rip.style.left = (cx - rect.left) + 'px';
      rip.style.top = (cy - rect.top) + 'px';
      shell.appendChild(rip);
      setTimeout(() => rip.remove(), 320);
    }
  }

  function animateCounts(node) {
    node.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / 560);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('ru-RU');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function setClean(on) {
    cleanMode = on;
    shell.classList.toggle('clean-mode', on);
    if (on) {
      cleanNotice.classList.add('show');
      setTimeout(() => cleanNotice.classList.remove('show'), 1500);
    }
  }

  function findMorphPair(prevNode, nextNode) {
    if (!prevNode || !nextNode) return null;
    const pairs = [
      ['.hero-who-name', '.trophy-name'],
      ['.hero-who-name', '.hero-who-name'],
      ['.giant-num', '.giant-num'],
      ['.giant-num', '.trophy-num'],
      ['.ls-num', '.giant-num'],
      ['.big-title', '.big-title'],
      ['.big-title', '.trophy-name'],
      ['.pill-cta', '.drill-btn'],
      ['.drill-btn', '.drill-btn']
    ];
    for (const [selA, selB] of pairs) {
      const a = prevNode.querySelector(selA);
      const b = nextNode.querySelector(selB);
      if (a && b) return [a, b];
    }
    return null;
  }

  function runMagicMove(prevNode, nextNode) {
    const pair = findMorphPair(prevNode, nextNode);
    if (!pair) return;
    const [fromEl, toEl] = pair;
    const shellRect = shell.getBoundingClientRect();
    const r1 = fromEl.getBoundingClientRect();
    const r2 = toEl.getBoundingClientRect();
    if (!r1.width || !r2.width || !r1.height || !r2.height) return;

    const ghost = fromEl.cloneNode(true);
    ghost.className = fromEl.className + ' morph-ghost';
    ghost.style.left = (r1.left - shellRect.left) + 'px';
    ghost.style.top = (r1.top - shellRect.top) + 'px';
    ghost.style.width = r1.width + 'px';
    ghost.style.color = getComputedStyle(fromEl).color;
    shell.appendChild(ghost);

    toEl.classList.add('morph-hide');
    const dx = r2.left - r1.left;
    const dy = r2.top - r1.top;
    const sx = Math.max(0.45, Math.min(2.2, r2.width / r1.width));
    const sy = Math.max(0.45, Math.min(2.2, r2.height / r1.height));

    const anim = ghost.animate([
      { transform: 'translate3d(0,0,0) scale(1,1)', opacity: 0.96, filter: 'blur(0px)' },
      { transform: `translate3d(${dx * 0.5}px, ${dy * 0.5 - 12}px, 0) scale(${(1 + sx) / 2}, ${(1 + sy) / 2})`, opacity: 0.85, filter: 'blur(1px)' },
      { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`, opacity: 0, filter: 'blur(0px)' }
    ], { duration: 560, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' });

    setTimeout(() => toEl.classList.remove('morph-hide'), 380);
    anim.onfinish = () => ghost.remove();
  }

  // Subtle film-shutter sound design on slide switch (separate AudioContext, safe for iOS)
  let sfxCtx = null;
  function playTransitionSfx() {
    if (!AudioDirector.isEnabled()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === 'suspended') sfxCtx.resume();
      const now = sfxCtx.currentTime;
      const osc = sfxCtx.createOscillator();
      const g = sfxCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(78, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.065);
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(g); g.connect(sfxCtx.destination);
      osc.start(now); osc.stop(now + 0.075);
    } catch {}
  }

  // Unique per-slide FX choreography (zero adjacent repeats, radar used once on Slide 11)
  const SLIDE_FX_48 = [
    'vortex', 'coverorbit', 'kinetic', 'moire', 'crt', 'speedlines', 'riso', 'spotlight', 'prism', 'bossshock',
    'radar', 'nebula', 'vortex', 'horizon', 'crt', 'slowmo', 'horizon', 'seismic', 'spotlight', 'rainbow',
    'bokeh', 'vortex', 'riso', 'prism', 'moire', 'kinetic', 'nebula', 'rainbow', 'equalizer', 'prism',
    'equalizer', 'kaleido', 'moire', 'kinetic', 'halftone', 'eclipse', 'halftone', 'spotlight', 'riso', 'crt',
    'moire', 'horizon', 'moire', 'slowmo', 'vortex', 'vortex', 'kaleido', 'rainbow'
  ];

  const cinemaWipe = document.getElementById('cinemaWipe');
  const cwCode = document.getElementById('cwCode');
  let lastTrack = null;
  function goTo(idx) {
    closeSheet();
    idx = Math.max(0, Math.min(TOTAL - 1, idx));
    const prevCur = cur;
    cur = idx;
    if (cur > 0) interacted = true;

    const s = SLIDES[cur];
    const tr = TRACKS[s.track] || TRACKS.parallel;
    const prevNode = prevCur !== cur ? slideNodes[prevCur] : null;
    const nextNode = slideNodes[cur];

    if (prevNode) {
      const leaveCls = cur > prevCur ? 'leaving-fwd' : 'leaving-back';
      prevNode.classList.remove('leaving-fwd', 'leaving-back');
      prevNode.classList.add(leaveCls);
      setTimeout(() => prevNode.classList.remove('leaving-fwd', 'leaving-back'), 540);
      playTransitionSfx();
    }

    if (cinemaWipe && prevCur !== cur) {
      if (cwCode) cwCode.textContent = `SCENE ${String(cur + 1).padStart(2, '0')} // ${tr.label.split('—')[0].trim().toUpperCase().slice(0, 14)}`;
      cinemaWipe.classList.remove('fire');
      void cinemaWipe.offsetWidth;
      cinemaWipe.classList.add('fire');
    }
    slideNodes.forEach((n, i) => n.classList.toggle('active', i === cur));
    if (prevNode) requestAnimationFrame(() => runMagicMove(prevNode, nextNode));
    dashes.forEach((d, i) => {
      d.classList.toggle('done', i < cur);
      d.classList.toggle('active', i === cur);
    });
    shell.classList.toggle('light-slide', !!s.light);
    shell.classList.toggle('gate-slide', !!s.gate);
    const resolvedFx = (s.fx && s.fx !== 'none') ? s.fx : (SLIDE_FX_48[cur] || 'kinetic');
    CanvasFX.setMode(resolvedFx, s.amb, !!s.light, s.track);
    stage.style.setProperty('--amb', s.amb || 'rgba(183,255,0,0.16)');

    slideNumTag.textContent = `${cur + 1}/${TOTAL}`;
    scrubber.value = cur + 1;
    scrubLbl.textContent = `Слайд ${cur + 1} / ${TOTAL}`;
    btnPrev.disabled = cur === 0;
    btnNext.disabled = cur === TOTAL - 1;

    npText.textContent = tr.label;
    lastTrack = s.track;
    AudioDirector.playTrack(s.track);
    // Preload next 4 distinct chapter tracks into memory Blob cache so mobile switching has 0ms lag
    const seenTracks = new Set([s.track]);
    for (let k = cur + 1; k < TOTAL && seenTracks.size < 5; k++) {
      const tk = SLIDES[k].track;
      if (tk && !seenTracks.has(tk)) {
        seenTracks.add(tk);
        AudioDirector.preload(tk);
      }
    }
    animateCounts(slideNodes[cur]);
  }

  function next(e) {
    if (cleanMode) { setClean(false); return; }
    if (cur < TOTAL - 1) {
      const nextTrack = SLIDES[cur + 1].track;
      if (AudioDirector.autoEnableIfAllowed(nextTrack)) updateSoundUI();
      flashCue('right', e?.clientX, e?.clientY);
      goTo(cur + 1);
    }
  }
  function prev(e) {
    if (cleanMode) { setClean(false); return; }
    if (cur > 0) {
      const prevTrack = SLIDES[cur - 1].track;
      if (AudioDirector.autoEnableIfAllowed(prevTrack)) updateSoundUI();
      flashCue('left', e?.clientX, e?.clientY);
      goTo(cur - 1);
    }
  }

  btnPrev.addEventListener('click', () => prev());
  btnNext.addEventListener('click', () => next());

  // Smart Instagram-style tap on #shell (NEVER steals clicks from interactive buttons/cards/sheets!)
  shell.addEventListener('click', (e) => {
    if (sheetOpen) return;
    if (cleanMode) { setClean(false); return; }
    if (e.target.closest('button, a, input, .chrome-top, .now-playing, .detail-sheet, .sheet-backdrop')) return;
    const rect = shell.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.30) prev(e);
    else next(e);
  });

  btnSound.addEventListener('click', (e) => {
    e.stopPropagation();
    AudioDirector.toggle(SLIDES[cur].track);
    updateSoundUI();
  });
  btnClean.addEventListener('click', (e) => { e.stopPropagation(); setClean(!cleanMode); });
  scrubber.addEventListener('input', () => {
    const targetIdx = parseInt(scrubber.value, 10) - 1;
    if (AudioDirector.autoEnableIfAllowed(SLIDES[targetIdx].track)) updateSoundUI();
    goTo(targetIdx);
  });

  // Delegate interactive clicks inside slides
  slidesEl.addEventListener('click', async (e) => {
    const gateBtn = e.target.closest('#btnGateStart');
    if (gateBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      AudioDirector.enable(SLIDES[1].track);
      updateSoundUI();
      goTo(1);
      return;
    }

    const startBtn = e.target.closest('#btnStart');
    if (startBtn) { e.stopPropagation(); AudioDirector.enable(SLIDES[2].track); updateSoundUI(); next(); return; }

    const restartBtn = e.target.closest('#btnRestart');
    if (restartBtn) { e.stopPropagation(); goTo(1); return; }

    const toHeroes = e.target.closest('#btnToHeroes');
    if (toHeroes) { e.stopPropagation(); goTo(27); return; }

    const shareAll = e.target.closest('#btnShareAll');
    if (shareAll) {
      e.stopPropagation();
      const base = location.href.split('?')[0];
      const urlLine = base.startsWith('http') ? `\n\nОткрыть (включай звук 🔊): ${base}` : '';
      const txt = `✸ РАСПАКОВКА QA 2026 [26.12 EDITION] — Лавка × Яндекс.Про!\n\n48 слайдов итогов года по Трекеру + всему чату + кунсткамера багов, спидраны, интерактивные Топ-6 и постер-карточки:\n• 989 закрытых задач | 993 созданных тикета | 3 466 на радаре\n• 29 критов и блокеров | 11 очередей Яндекса | 10 711 сообщений\n• Угадайки, чек Лавки, интерактивный словарь и саундтрек из 20 треков!${urlLine}`;
      try { await navigator.clipboard.writeText(txt); showToast('Тизер со ссылкой скопирован!'); } catch { alert(txt); }
      return;
    }

    const drillBtn = e.target.closest('[data-sheet]');
    if (drillBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      openSheet(drillBtn.getAttribute('data-sheet'));
      return;
    }

    const wordBtn = e.target.closest('[data-word]');
    if (wordBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      openWordSheet(wordBtn.getAttribute('data-word'));
      return;
    }

    const dossierBtn = e.target.closest('[data-dossier]');
    if (dossierBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      openDossierSheet(dossierBtn.getAttribute('data-dossier'));
      return;
    }

    const topTab = e.target.closest('.top-tab');
    if (topTab) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      const slideEl = topTab.closest('.slide');
      const targetId = topTab.getAttribute('data-tab');
      slideEl.querySelectorAll('.top-tab').forEach(b => b.classList.toggle('active', b === topTab));
      slideEl.querySelectorAll('.top-panel').forEach(p => p.classList.toggle('active', p.id === targetId));
      return;
    }

    const jumpHero = e.target.closest('[data-jump-hero]');
    if (jumpHero) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      const id = jumpHero.getAttribute('data-jump-hero');
      if (AudioDirector.autoEnableIfAllowed(SLIDES[HERO_CARDS[id].slideIdx].track)) updateSoundUI();
      goTo(HERO_CARDS[id].slideIdx);
      return;
    }

    const jumpArc = e.target.closest('[data-jump-arc]');
    if (jumpArc) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      const id = jumpArc.getAttribute('data-jump-arc');
      if (AudioDirector.autoEnableIfAllowed(SLIDES[HERO_CARDS[id].arcIdx].track)) updateSoundUI();
      goTo(HERO_CARDS[id].arcIdx);
      return;
    }

    const pngBtn = e.target.closest('[data-png]');
    if (pngBtn) {
      e.stopPropagation();
      triggerNameDropBloom(e);
      exportHeroPNG(pngBtn.getAttribute('data-png'));
      showToast('PNG 1080×1920 сохранён!');
      return;
    }

    const linkBtn = e.target.closest('[data-link]');
    if (linkBtn) {
      e.stopPropagation();
      const id = linkBtn.getAttribute('data-link');
      const link = `${location.href.split('?')[0]}?me=${id}`;
      try { await navigator.clipboard.writeText(link); showToast('Прямая ссылка скопирована!'); } catch { alert(link); }
      return;
    }

    const qBtn = e.target.closest('.quiz-btn');
    if (qBtn) {
      e.stopPropagation();
      const box = qBtn.closest('[data-quiz]');
      if (box.dataset.answered === '1') {
        const rect = shell.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.30) prev(e);
        else next(e);
        return;
      }
      box.dataset.answered = '1';
      triggerNameDropBloom(e);
      if (AudioDirector.autoEnableIfAllowed(SLIDES[cur].track)) updateSoundUI();
      const qid = box.getAttribute('data-quiz');
      box.querySelectorAll('.quiz-btn').forEach(b => {
        b.classList.add(b.getAttribute('data-ok') === '1' ? 'correct' : 'wrong');
      });
      const rev = document.getElementById('rev-' + qid);
      if (rev) rev.classList.add('show');
      return;
    }
  });

  // Keyboard & Touch swipe
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (sheetOpen) { closeSheet(); return; }
      if (cleanMode) { setClean(false); return; }
    }
    if (sheetOpen) return;
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'm' || e.key === 'M') { AudioDirector.toggle(SLIDES[cur].track); updateSoundUI(); }
  });

  // True 3D Pointer/Touch Parallax Tilt (--rx / --ry on .shell)
  function updateTilt(cx, cy) {
    const r = shell.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const nx = ((cx - r.left) / r.width - 0.5) * 2;
    const ny = ((cy - r.top) / r.height - 0.5) * 2;
    shell.style.setProperty('--rx', (-ny * 6.5).toFixed(2) + 'deg');
    shell.style.setProperty('--ry', (nx * 7.5).toFixed(2) + 'deg');
  }
  shell.addEventListener('pointermove', e => updateTilt(e.clientX, e.clientY), { passive: true });
  shell.addEventListener('pointerleave', () => {
    shell.style.setProperty('--rx', '0deg');
    shell.style.setProperty('--ry', '0deg');
  });

  let tx = 0, ty = 0;
  shell.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  shell.addEventListener('touchend', (e) => {
    if (sheetOpen) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prev();
  }, { passive: true });

  // Warm up opening chapter tracks immediately on load
  ['parallel', 'f1', 'crown', 'daylight'].forEach(k => AudioDirector.preload(k));

  // Deep-link ?me=...
  const me = new URLSearchParams(location.search).get('me');
  if (me && HERO_CARDS[me]) goTo(HERO_CARDS[me].slideIdx);
  else goTo(0);
})();
