/* =========================================================
   CEKREK — CORETAN (Free Drawing)
   Setiap coretan disimpan sebagai titik-titik dalam koordinat frame,
   jadi bisa digambar ulang di ukuran berapa pun (preview, PNG, GIF).
   ========================================================= */

const Drawing = (() => {
  const TOOLS = {
    pen:         { name: 'Pen', icon: '🖊️', width: 6 },
    marker:      { name: 'Marker', icon: '🖍️', width: 16 },
    highlighter: { name: 'Stabilo', icon: '🖌️', width: 30, alpha: 0.35 },
    glitter:     { name: 'Glitter', icon: '✨', width: 10 },
    eraser:      { name: 'Penghapus', icon: '🧽', width: 34 },
  };

  function path(ctx, pts) {
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[0][0] + 0.01, pts[0][1]);
      return;
    }
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) { // garis dihaluskan
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
  }

  function sparklePath(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  }

  // gambar satu coretan pada ctx (ctx sudah dalam koordinat frame)
  function renderStroke(ctx, st) {
    if (!st.points.length) return;
    const tool = TOOLS[st.tool] || TOOLS.pen;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = st.width;
    ctx.strokeStyle = st.color;
    if (st.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = '#000';
      path(ctx, st.points); ctx.stroke();
    } else if (st.tool === 'highlighter') {
      ctx.globalAlpha = tool.alpha;
      ctx.lineCap = 'square';
      path(ctx, st.points); ctx.stroke();
    } else if (st.tool === 'glitter') {
      ctx.shadowColor = st.color; ctx.shadowBlur = st.width * 1.2;
      path(ctx, st.points); ctx.stroke();
      ctx.shadowBlur = 0;
      // butiran kilau, posisinya tetap (pakai seed) supaya tidak berkedip
      const rand = rng(st.seed || 1);
      ctx.fillStyle = '#ffffff';
      let acc = 0;
      for (let i = 1; i < st.points.length; i++) {
        const [x0, y0] = st.points[i - 1], [x1, y1] = st.points[i];
        acc += Math.hypot(x1 - x0, y1 - y0);
        while (acc > st.width * 1.4) {
          acc -= st.width * 1.4;
          const x = x1 + (rand() - 0.5) * st.width * 2.2, y = y1 + (rand() - 0.5) * st.width * 2.2;
          ctx.globalAlpha = 0.6 + rand() * 0.4;
          if (rand() < 0.35) sparklePath(ctx, x, y, st.width * (0.5 + rand() * 0.6));
          else { ctx.beginPath(); ctx.arc(x, y, st.width * (0.12 + rand() * 0.18), 0, Math.PI * 2); ctx.fill(); }
        }
      }
    } else {
      path(ctx, st.points); ctx.stroke();
    }
    ctx.restore();
  }

  // lapisan coretan (cache per ukuran & versi) — penghapus hanya menghapus coretan, bukan foto
  const cache = new Map();
  function layer(strokes, L, scale, version) {
    if (!strokes.length) return null;
    const key = `${L.w}x${L.h}|${scale.toFixed(4)}|${version}`;
    if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas');
    c.width = Math.round(L.w * scale);
    c.height = Math.round(L.h * scale);
    const ctx = c.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    strokes.forEach((s) => renderStroke(ctx, s));
    if (cache.size > 6) cache.delete(cache.keys().next().value);
    cache.set(key, c);
    return c;
  }

  return { TOOLS, renderStroke, layer };
})();
