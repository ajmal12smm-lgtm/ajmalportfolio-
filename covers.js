/* Moving covers for the home page. Each one is drawn in a 480 x 270 frame and loops without a visible restart. */
function motionCover(canvas, id, still) {
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const ACCENT = css('--accent'), SECOND = css('--second'), INK = css('--ink'), DIM = css('--dim'), DARK = css('--deep');
  const TAU = Math.PI * 2, c = canvas.getContext('2d');
  const ease = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const line = (col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
  const box = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tri = (x, y, s) => { c.beginPath(); c.moveTo(x - s * .5, y - s * .62); c.lineTo(x + s * .62, y); c.lineTo(x - s * .5, y + s * .62); c.closePath(); };

  const scenes = {
    // A row of tall frames, swiped one by one
    reels(t) {
      const p = t / 1.9, k = Math.floor(p), move = ease(clamp((p - k) * 1.9 - .9)), pitch = 126;
      for (let i = -3; i <= 4; i++) {
        const x = 240 + (i - move) * pitch, near = clamp(1 - Math.abs(x - 240) / pitch), s = .8 + .2 * near;
        c.save(); c.translate(x, 122); c.scale(s, s);
        box(-53, -94, 106, 188, 12);
        c.globalAlpha = near; c.fillStyle = ACCENT; c.fill();
        c.globalAlpha = 1; line(near > .5 ? ACCENT : DIM, 3); c.stroke();
        tri(2, 0, 30); c.fillStyle = near > .5 ? DARK : DIM; c.fill();
        c.restore();
      }
    },
    // A shape easing along its curve, leaving its in-between frames behind
    motion(t) {
      const P = [[70, 176], [265, 176], [215, 48], [410, 48]];
      const at = u => [0, 1].map(a => (1 - u) ** 3 * P[0][a] + 3 * (1 - u) ** 2 * u * P[1][a] + 3 * (1 - u) * u * u * P[2][a] + u ** 3 * P[3][a]);
      line(DIM, 1); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(30, 48 + i * 32); c.lineTo(450, 48 + i * 32); c.stroke(); }
      line(INK, 1.5); c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.moveTo(...P[3]); c.lineTo(...P[2]); c.stroke();
      line(ACCENT, 6); c.beginPath(); c.moveTo(...P[0]); c.bezierCurveTo(...P[1], ...P[2], ...P[3]); c.stroke();
      c.fillStyle = INK; for (const [x, y] of P) c.fillRect(x - 5, y - 5, 10, 10);
      const go = q => { const x = ((q / 2.4) % 2 + 2) % 2; return ease(x < 1 ? clamp(x * 1.25) : clamp(1 - (x - 1) * 1.25)); };
      for (let i = 7; i >= 0; i--) {
        const u = go(t - i * .07), [x, y] = at(u);
        c.save(); c.translate(x, y); c.rotate(u * Math.PI); c.globalAlpha = i ? .4 - i * .045 : 1;
        box(-23, -23, 46, 46, 6 + 17 * Math.sin(u * Math.PI));
        if (i) { line(ACCENT, 2); c.stroke(); } else { c.fillStyle = SECOND; c.fill(); }
        c.restore();
      }
    },
    // A billboard whose slats turn over to show the next ad
    commercials(t) {
      const X = 110, Y = 48, w = 260, h = 118, N = 13, sw = w / N;
      const ads = [
        () => { c.fillStyle = ACCENT; c.fillRect(X, Y, w, h); c.fillStyle = DARK; tri(X + w / 2 + 3, Y + h / 2, 62); c.fill(); },
        () => { c.fillStyle = SECOND; c.fillRect(X, Y, w, h); c.fillStyle = DARK; for (let i = 0; i < 4; i++) { c.save(); c.translate(X + w / 2, Y + h / 2); c.rotate(i * Math.PI / 4); box(-44, -7, 88, 14, 7); c.fill(); c.restore(); } },
        () => { c.fillStyle = DIM; c.fillRect(X, Y, w, h); c.fillStyle = ACCENT; [28, 46, 64, 88].forEach((b, i) => { box(X + 66 + i * 34, Y + 104 - b, 26, b, 4); c.fill(); }); }
      ];
      const p = t / 2.8, k = Math.floor(p), q = (p - k) * 2.8;
      line(DIM, 6); c.beginPath(); c.moveTo(X + 60, Y + h); c.lineTo(X + 60, 262); c.moveTo(X + w - 60, Y + h); c.lineTo(X + w - 60, 262); c.stroke();
      for (let i = 0; i < N; i++) {
        const turn = ease(clamp((q - 1.5 - i * .045) / .7)), face = turn < .5 ? k : k + 1, sx = Math.abs(Math.cos(turn * Math.PI)), cx = X + (i + .5) * sw;
        if (sx < .02) continue;
        c.save(); c.translate(cx, 0); c.scale(sx, 1); c.translate(-cx, 0);
        c.beginPath(); c.rect(cx - sw / 2, Y, sw + .4, h); c.clip(); ads[((face % 3) + 3) % 3](); c.globalAlpha = .55 * (1 - sx); c.fillStyle = DARK; c.fillRect(X, Y, w, h); c.restore();
      }
      box(X - 5, Y - 5, w + 10, h + 10, 6); line(INK, 4); c.stroke();
      for (const x of [X + 45, X + w / 2, X + w - 45]) {
        c.globalAlpha = .1 + .05 * Math.sin(t * TAU / 2.8 + x); c.fillStyle = ACCENT; c.beginPath(); c.moveTo(x - 7, 26); c.lineTo(x + 7, 26); c.lineTo(x + 46, Y + h); c.lineTo(x - 46, Y + h); c.fill(); c.globalAlpha = 1;
        line(INK, 3); c.beginPath(); c.moveTo(x, Y - 6); c.lineTo(x, 24); c.stroke(); box(x - 12, 18, 24, 9, 4); c.fillStyle = ACCENT; c.fill();
      }
    },
    // A turning wireframe ring
    '3d'(t) {
      const U = 26, V = 12, a = t * TAU / 14, tilt = 1.05 + .3 * Math.sin(t * TAU / 14), pts = [];
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) {
        const u = i / U * TAU + a, v = j / V * TAU - a * 2, r = 74 + 34 * Math.cos(v);
        const x = r * Math.cos(u), y0 = r * Math.sin(u), z0 = 34 * Math.sin(v);
        const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt), z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt), f = 420 / (420 - z);
        const q = .5; pts.push([240 + (x * Math.cos(q) - y * Math.sin(q)) * f, 122 + (x * Math.sin(q) + y * Math.cos(q)) * f, z]);
      }
      const seg = [];
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const p = pts[i * V + j]; for (const q of [pts[((i + 1) % U) * V + j], pts[i * V + (j + 1) % V]]) seg.push([p, q, (p[2] + q[2]) / 2]); }
      seg.sort((m, n) => m[2] - n[2]);
      for (const [p, q, z] of seg) { const n = clamp((z + 105) / 210); c.globalAlpha = .1 + .9 * n * n; line(ACCENT, .8 + 1.6 * n); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
      c.globalAlpha = 1;
    },
    // A player on top, its editing timeline running underneath
    youtube(t) {
      const D = 8, p = (t % D) / D;
      box(152, 18, 176, 100, 10); line(INK, 3); c.stroke();
      const s = 1 + .06 * Math.sin(t * TAU / 2); tri(239, 60, 36 * s); c.fillStyle = ACCENT; c.fill();
      line(DIM, 4); c.beginPath(); c.moveTo(166, 103); c.lineTo(314, 103); c.stroke();
      line(ACCENT, 4); c.beginPath(); c.moveTo(166, 103); c.lineTo(166 + 148 * p, 103); c.stroke();
      const W = 360, off = p * W, rows = [[[0, 90, 1], [98, 52, 0], [158, 120, 1], [286, 66, 0]], [[20, 70, 0], [98, 140, 1], [246, 50, 0], [304, 68, 1]]];
      rows.forEach((row, r) => { for (const [x, w, on] of row) for (const k of [-1, 0, 1, 2]) { box(x - off + k * W + 60, 134 + r * 29, w, 23, 5); if (on) { c.fillStyle = r ? SECOND : ACCENT; c.fill(); } else { line(DIM, 2); c.stroke(); } } });
      line(DIM, 3); c.beginPath();
      for (let i = -10; i < 110; i++) { const x = i * 8 - off, n = i % 45, h = 2 + 6 * Math.abs(Math.sin(n * TAU / 45 * 4) * Math.cos(n * TAU / 45 * 7)); if (x > -5 && x < 485) { c.moveTo(x, 196 - h); c.lineTo(x, 196 + h); } }
      c.stroke();
      line(INK, 2.5); c.beginPath(); c.moveTo(240, 128); c.lineTo(240, 207); c.stroke(); c.fillStyle = INK; c.beginPath(); c.moveTo(232, 123); c.lineTo(248, 123); c.lineTo(240, 134); c.fill();
    },
    // Any other page: the site's own line, drifting
    other(t) {
      const w = t * TAU / 8; line(ACCENT, 16); c.beginPath();
      for (let x = -200; x <= 680; x += 6) c.lineTo(x, 120 + 50 * Math.sin(x / 85 + w) + 20 * Math.sin(x / 40 - w));
      c.stroke();
    }
  };
  const draw = scenes[id] || scenes.other;
  // Each cover rests on a good still frame and only moves while it is hovered.
  let W = 0, H = 0, on = false, raf = 0, last = 0, speed = 0;
  let time = { reels: .5, motion: 1.15, commercials: .5, youtube: 3 }[id] || 1;
  const paint = t => {
    if (!W) return;
    const s = Math.min(W / 480, H / 270);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    c.setTransform(s, 0, 0, s, (W - 480 * s) / 2, (H - 270 * s) / 2); c.globalAlpha = 1;
    // Glow behind the drawing
    const g = c.createRadialGradient(240, 125, 0, 240, 125, 250); g.addColorStop(0, ACCENT); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalAlpha = .15 + .04 * Math.sin(t * TAU / 6); c.fillStyle = g; c.fillRect(-60, -60, 600, 390); c.globalAlpha = 1;
    c.save(); draw(t); c.restore();
  };
  const loop = ms => {
    const dt = Math.min((ms - last) / 1000, .05); last = ms;
    speed += ((on ? 1 : 0) - speed) * Math.min(1, dt * 7);          // eases in and out, never snaps
    time += dt * speed; paint(time);
    if (on || speed > .01) raf = requestAnimationFrame(loop); else raf = speed = 0;
  };
  const play = go => { on = go; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(canvas.clientWidth * d); H = canvas.height = Math.round(canvas.clientHeight * d);
    paint(time);
  }).observe(canvas);
  if (still) return;
  const tile = canvas.closest('.tile') || canvas;
  tile.addEventListener('focus', () => play(tile.matches(':focus-visible'))); tile.addEventListener('blur', () => play(false));
  if (matchMedia('(hover: hover)').matches) {
    tile.addEventListener('pointerenter', () => play(true)); tile.addEventListener('pointerleave', () => play(false));
  } else {
    // Phones have no hover, so a cover moves while it is in the middle of the screen
    new IntersectionObserver(([e]) => play(e.isIntersecting), { rootMargin: '-38% 0px -38% 0px' }).observe(tile);
  }
}
