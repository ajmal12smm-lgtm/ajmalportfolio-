/* Moving covers for the home page. Each one is drawn in a 270 x 480 frame and loops without a visible restart. */
function motionCover(canvas, id, still) {
  const LIME = 'rgb(157,255,0)', INK = 'rgb(244,246,240)', DIM = 'rgb(92,95,89)', DARK = 'rgb(30,30,30)';
  const TAU = Math.PI * 2, c = canvas.getContext('2d');
  const ease = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const line = (col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
  const box = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tri = (x, y, s) => { c.beginPath(); c.moveTo(x - s * .5, y - s * .62); c.lineTo(x + s * .62, y); c.lineTo(x - s * .5, y + s * .62); c.closePath(); };

  const scenes = {
    // A feed of tall frames, swiped one by one
    reels(t) {
      const p = t / 1.9, k = Math.floor(p), move = ease(clamp((p - k) * 1.9 - .9)), pitch = 246;
      for (let i = -2; i <= 2; i++) {
        const y = 200 + (i - move) * pitch, near = clamp(1 - Math.abs(y - 200) / pitch), s = .84 + .16 * near;
        c.save(); c.translate(135, y); c.scale(s, s);
        box(-65, -115, 130, 230, 14);
        c.globalAlpha = near; c.fillStyle = LIME; c.fill();
        c.globalAlpha = 1; line(near > .5 ? LIME : DIM, 3); c.stroke();
        tri(2, 0, 34); c.fillStyle = near > .5 ? DARK : DIM; c.fill();
        c.restore();
      }
    },
    // A shape easing along its curve, leaving its in-between frames behind
    motion(t) {
      const P = [[45, 305], [165, 305], [105, 85], [225, 85]];
      const at = u => [0, 1].map(a => (1 - u) ** 3 * P[0][a] + 3 * (1 - u) ** 2 * u * P[1][a] + 3 * (1 - u) * u * u * P[2][a] + u ** 3 * P[3][a]);
      line(DIM, 1); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(22, 85 + i * 44); c.lineTo(248, 85 + i * 44); c.stroke(); }
      line(INK, 1.5); c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.moveTo(...P[3]); c.lineTo(...P[2]); c.stroke();
      line(LIME, 7); c.beginPath(); c.moveTo(...P[0]); c.bezierCurveTo(...P[1], ...P[2], ...P[3]); c.stroke();
      c.fillStyle = INK; for (const [x, y] of P) c.fillRect(x - 5, y - 5, 10, 10);
      const go = q => { const x = ((q / 2.4) % 2 + 2) % 2; return ease(x < 1 ? clamp(x * 1.25) : clamp(1 - (x - 1) * 1.25)); };
      for (let i = 7; i >= 0; i--) {
        const u = go(t - i * .07), [x, y] = at(u);
        c.save(); c.translate(x, y); c.rotate(u * Math.PI); c.globalAlpha = i ? .4 - i * .045 : 1;
        box(-25, -25, 50, 50, 6 + 19 * Math.sin(u * Math.PI));
        if (i) { line(LIME, 2); c.stroke(); } else { c.fillStyle = INK; c.fill(); }
        c.restore();
      }
    },
    // A product in the viewfinder, filling up while the camera holds focus
    commercials(t) {
      const w = t * TAU / 6, bottle = () => { c.beginPath(); c.moveTo(115, 92); c.lineTo(115, 138); c.bezierCurveTo(115, 162, 85, 168, 85, 200); c.lineTo(85, 312); c.quadraticCurveTo(85, 328, 101, 328); c.lineTo(169, 328); c.quadraticCurveTo(185, 328, 185, 312); c.lineTo(185, 200); c.bezierCurveTo(185, 168, 155, 162, 155, 138); c.lineTo(155, 92); c.closePath(); };
      c.save(); bottle(); c.clip();
      const level = 215 - 45 * Math.sin(w);
      c.beginPath(); c.moveTo(70, 340); for (let x = 70; x <= 200; x += 4) c.lineTo(x, level + 5 * Math.sin(x / 15 + w * 3)); c.lineTo(200, 340); c.fillStyle = LIME; c.fill();
      c.fillStyle = DARK; for (let i = 0; i < 6; i++) { const q = (t / 3 + i / 6) % 1, y = 325 - q * 150; if (y > level + 12) { c.beginPath(); c.arc(100 + (i * 37) % 72, y, 2 + i % 3, 0, TAU); c.fill(); } }
      const sweep = ((t / 6) % 1) * 460 - 60; c.globalAlpha = .4; c.fillStyle = INK; c.beginPath(); c.moveTo(sweep, 80); c.lineTo(sweep + 24, 80); c.lineTo(sweep - 40, 340); c.lineTo(sweep - 64, 340); c.fill();
      c.restore();
      bottle(); line(INK, 4); c.stroke(); box(110, 72, 50, 20, 5); c.fillStyle = INK; c.fill();
      const b = 6 * Math.sin(w * 2), L = 34 + b, T = 42 + b, X = 270 - L, Y = 358 - b, s = 26;
      line(LIME, 4); c.beginPath();
      for (const [x, y, dx, dy] of [[L, T, 1, 1], [X, T, -1, 1], [L, Y, 1, -1], [X, Y, -1, -1]]) { c.moveTo(x + dx * s, y); c.lineTo(x, y); c.lineTo(x, y + dy * s); }
      c.stroke();
      if (t % 1.5 < .9) { c.fillStyle = LIME; c.beginPath(); c.arc(X - 14, T + 15, 5, 0, TAU); c.fill(); }
    },
    // A turning wireframe ring
    '3d'(t) {
      const U = 26, V = 12, a = t * TAU / 14, tilt = 1.05 + .3 * Math.sin(t * TAU / 14), pts = [];
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) {
        const u = i / U * TAU + a, v = j / V * TAU - a * 2, r = 74 + 34 * Math.cos(v);
        const x = r * Math.cos(u), y0 = r * Math.sin(u), z0 = 34 * Math.sin(v);
        const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt), z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt), f = 420 / (420 - z);
        const q = .5; pts.push([135 + (x * Math.cos(q) - y * Math.sin(q)) * f, 205 + (x * Math.sin(q) + y * Math.cos(q)) * f, z]);
      }
      const seg = [];
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const p = pts[i * V + j]; for (const q of [pts[((i + 1) % U) * V + j], pts[i * V + (j + 1) % V]]) seg.push([p, q, (p[2] + q[2]) / 2]); }
      seg.sort((m, n) => m[2] - n[2]);
      for (const [p, q, z] of seg) { const n = clamp((z + 105) / 210); c.globalAlpha = .1 + .9 * n * n; line(LIME, .8 + 1.6 * n); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
      c.globalAlpha = 1;
    },
    // A player on top, its editing timeline running underneath
    youtube(t) {
      const D = 8, p = (t % D) / D;
      box(28, 74, 214, 122, 12); line(INK, 3.5); c.stroke();
      const s = 1 + .06 * Math.sin(t * TAU / 2); tri(134, 128, 44 * s); c.fillStyle = LIME; c.fill();
      line(DIM, 5); c.beginPath(); c.moveTo(44, 178); c.lineTo(226, 178); c.stroke();
      line(LIME, 5); c.beginPath(); c.moveTo(44, 178); c.lineTo(44 + 182 * p, 178); c.stroke();
      c.save(); box(0, 215, 270, 130, 0); c.clip();
      const W = 360, off = p * W, rows = [[[0, 90, 1], [98, 52, 0], [158, 120, 1], [286, 66, 0]], [[20, 70, 0], [98, 140, 1], [246, 50, 0], [304, 68, 1]]];
      rows.forEach((row, r) => { for (const [x, w, on] of row) for (const k of [-1, 0, 1]) { box(x - off + k * W + 135, 222 + r * 38, w, 30, 5); if (on) { c.fillStyle = r ? INK : LIME; c.fill(); } else { line(DIM, 2); c.stroke(); } } });
      line(DIM, 3); c.beginPath();
      for (let i = -30; i < 90; i++) { const x = i * 8 - off + 135, n = ((i % 45) + 45) % 45, h = 4 + 12 * Math.abs(Math.sin(n * TAU / 45 * 4) * Math.cos(n * TAU / 45 * 7)); if (x > -5 && x < 275) { c.moveTo(x, 320 - h); c.lineTo(x, 320 + h); } }
      c.stroke(); c.restore();
      line(INK, 2.5); c.beginPath(); c.moveTo(135, 212); c.lineTo(135, 342); c.stroke(); c.fillStyle = INK; c.beginPath(); c.moveTo(127, 206); c.lineTo(143, 206); c.lineTo(135, 217); c.fill();
    },
    // Any other page: the site's own line, drifting
    other(t) {
      const w = t * TAU / 8; line(LIME, 16); c.beginPath();
      for (let x = -200; x <= 470; x += 6) c.lineTo(x, 210 + 70 * Math.sin(x / 85 + w) + 20 * Math.sin(x / 40 - w));
      c.stroke();
    }
  };
  const draw = scenes[id] || scenes.other;
  let W = 0, H = 0, on = false, raf = 0;
  const paint = t => {
    if (!W) return;
    const s = Math.min(W / 270, H / 440);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    c.setTransform(s, 0, 0, s, (W - 270 * s) / 2, 0); c.globalAlpha = 1;
    c.save(); draw(t); c.restore();
  };
  const loop = ms => { paint(ms / 1000); raf = on ? requestAnimationFrame(loop) : 0; };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(canvas.clientWidth * d); H = canvas.height = Math.round(canvas.clientHeight * d);
    paint(still ? 1 : performance.now() / 1000);
  }).observe(canvas);
  if (!still) new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(canvas);
}
