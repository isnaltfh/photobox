/* =========================================================
   CEKREK — EDITOR DEKORASI
   Stiker (geser, ukuran, putar, duplikat, hapus), coretan,
   teks, Stiker Saya, serta Undo / Redo.
   Semua posisi memakai koordinat frame, sehingga hiasan ikut
   tersimpan di preview, PNG, GIF Live, dan Print.
   ========================================================= */

const Deco = (() => {
  // ---------- data dekorasi ----------
  const state = { items: [], strokes: [], version: 0 };
  let history = [], hIndex = 0, openSnapshot = null;
  let selected = null;           // item yang sedang dipilih
  let tab = 'stickers';
  let drawTool = 'pen', drawColor = '#ff5fa2', drawSize = 1;
  let txtColor = '#ffffff';
  let L = null;                  // layout yang sedang diedit
  let base = null;               // gambar dasar (foto + frame, tanpa dekorasi)
  let unit = 100;                // ukuran dasar stiker untuk layout ini
  let myStickers = [];           // { id, src, img }
  let currentCat = STICKER_CATS[0].id;

  const COLORS = ['#ffffff', '#222222', '#ff5fa2', '#ff4d6d', '#ff8a3d', '#ffd23f', '#3ddc97', '#4cc9f0', '#3a86ff', '#7b61ff'];
  const FONTS = {
    gaegu:  (s) => `700 ${s}px "Gaegu", "Comic Sans MS", cursive`,
    round:  (s) => `800 ${s}px "Baloo 2", "Segoe UI", sans-serif`,
    script: (s) => `${s * 0.85}px "Pacifico", "Segoe Script", cursive`,
    serif:  (s) => `italic 600 ${s}px "Cormorant Garamond", Georgia, serif`,
    sans:   (s) => `700 ${s * 0.8}px "Montserrat", "Segoe UI", sans-serif`,
  };
  const EMOJI_FONT = (s) => `${s}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;

  const canvas = $('deco-canvas');
  const ctx = canvas.getContext('2d');
  const measureCtx = document.createElement('canvas').getContext('2d');

  // ---------- util ----------
  const snapshot = () => ({ items: state.items.map((o) => ({ ...o })), strokes: state.strokes.slice() });
  function restore(snap) {
    state.items = snap.items.map((o) => ({ ...o }));
    state.strokes = snap.strokes.slice();
    state.version++;
    selected = null;
  }
  function commit() {
    state.version++;
    history = history.slice(0, hIndex + 1);
    history.push(snapshot());
    if (history.length > 60) history.shift();
    hIndex = history.length - 1;
    updateHistoryButtons();
    request();
  }
  function updateHistoryButtons() {
    $('deco-undo').disabled = hIndex <= 0;
    $('deco-redo').disabled = hIndex >= history.length - 1;
  }

  // ukuran item sebelum skala (lebar & tinggi lokal)
  function itemSize(it) {
    if (it.type === 'emoji') return { w: it.base * 1.15, h: it.base * 1.15 };
    if (it.type === 'shape') return { w: it.base, h: it.base };
    if (it.type === 'image') return { w: it.w, h: it.h };
    measureCtx.font = FONTS[it.font](it.size);
    return { w: Math.max(it.size, measureCtx.measureText(it.text).width) + it.size * 0.4, h: it.size * 1.35 };
  }

  function drawItem(c, it) {
    c.save();
    c.translate(it.x, it.y);
    c.rotate(it.rot);
    c.scale(it.scale, it.scale);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (it.type === 'emoji') {
      c.font = EMOJI_FONT(it.base);
      c.fillText(it.char, 0, it.base * 0.06);
    } else if (it.type === 'shape') {
      drawShape(c, it.shape, it.color, it.base);
    } else if (it.type === 'image') {
      if (it.img && it.img.complete) c.drawImage(it.img, -it.w / 2, -it.h / 2, it.w, it.h);
    } else if (it.type === 'text') {
      c.globalAlpha = it.opacity;
      c.font = FONTS[it.font](it.size);
      if (it.outline) {
        c.lineJoin = 'round';
        c.lineWidth = it.size * 0.2;
        c.strokeStyle = isLight(it.color) ? 'rgba(40,30,35,0.85)' : '#ffffff';
        c.strokeText(it.text, 0, 0);
      }
      c.fillStyle = it.color;
      c.fillText(it.text, 0, 0);
    }
    c.restore();
  }
  function isLight(hex) {
    const n = parseInt(String(hex).replace('#', ''), 16);
    return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 200;
  }

  // dipanggil oleh compose() di script.js → hiasan ikut ke preview, PNG, GIF Live & Print
  function draw(c, layout, scale) {
    if (!state.items.length && !state.strokes.length) return;
    const layer = Drawing.layer(state.strokes, layout, scale, state.version);
    if (layer) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(layer, 0, 0); c.restore(); }
    state.items.forEach((it) => drawItem(c, it));
  }

  // ---------- render editor ----------
  let pending = false, liveStroke = null;
  const tmp = document.createElement('canvas');
  function request() { if (!pending) { pending = true; requestAnimationFrame(render); } }
  function render() {
    pending = false;
    if (!base) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(base, 0, 0);
    // coretan
    const layer = Drawing.layer(state.strokes, L, 1, state.version);
    if (liveStroke) {
      tmp.width = canvas.width; tmp.height = canvas.height;
      const t = tmp.getContext('2d');
      if (layer) t.drawImage(layer, 0, 0);
      Drawing.renderStroke(t, liveStroke);
      ctx.drawImage(tmp, 0, 0);
    } else if (layer) ctx.drawImage(layer, 0, 0);
    // stiker & teks
    state.items.forEach((it) => drawItem(ctx, it));
    if (selected && tab !== 'draw') drawSelection(selected);
  }

  // ukuran 1 piksel layar dalam koordinat canvas
  const px = () => canvas.width / canvas.getBoundingClientRect().width;

  function handlePositions(it) {
    const { w, h } = itemSize(it);
    const hw = (w * it.scale) / 2, hh = (h * it.scale) / 2;
    const cos = Math.cos(it.rot), sin = Math.sin(it.rot);
    const at = (lx, ly) => ({ x: it.x + lx * cos - ly * sin, y: it.y + lx * sin + ly * cos });
    return { hw, hh, del: at(hw, -hh), dup: at(-hw, -hh), rot: at(hw, hh) };
  }

  function drawSelection(it) {
    const p = px();
    const { hw, hh, del, dup, rot } = handlePositions(it);
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate(it.rot);
    ctx.setLineDash([6 * p, 5 * p]);
    ctx.lineWidth = 2 * p;
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
    ctx.strokeStyle = '#e0457b';
    ctx.lineDashOffset = 6 * p;
    ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
    ctx.restore();
    const r = 13 * p;
    [[del, '#e0457b', '✕'], [dup, '#2e2a2b', '⧉'], [rot, '#2e2a2b', '↻']].forEach(([pt, bg, icon]) => {
      ctx.beginPath(); ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fillStyle = bg; ctx.fill();
      ctx.lineWidth = 2 * p; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = `700 ${r * 1.15}px "Segoe UI Symbol","Segoe UI",sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(icon, pt.x, pt.y + p);
    });
  }

  // ---------- menambah item ----------
  function addItem(it) {
    // posisi acak di area foto supaya stiker baru tidak menumpuk di tengah
    const item = { x: L.w * (0.18 + Math.random() * 0.64), y: (L.h - L.bottom) * (0.12 + Math.random() * 0.76), scale: 1, rot: (Math.random() - 0.5) * 0.4, ...it };
    if (item.type === 'text') { // teks panjang dikecilkan agar muat di frame
      const { w } = itemSize(item);
      if (w > L.w * 0.86) item.size *= (L.w * 0.86) / w;
      item.x = L.w / 2;
    }
    state.items.push(item);
    selected = item;
    syncSelectionUI();
    commit();
  }
  const addEmoji = (char) => addItem({ type: 'emoji', char, base: unit });
  const addShape = (shape, color) => addItem({ type: 'shape', shape, color, base: unit });
  const addWord = (w) => addItem({ type: 'text', text: w.text, font: w.font, color: w.color, size: unit * 0.55, opacity: 1, outline: true, rot: -0.12 });
  function addImage(st) {
    const k = (unit * 1.5) / Math.max(st.img.width, st.img.height);
    addItem({ type: 'image', src: st.src, img: st.img, w: st.img.width * k, h: st.img.height * k });
  }
  function addText() {
    const text = $('txt-input').value.trim() || 'hello ♡';
    addItem({ type: 'text', text, font: $('txt-font').value, color: txtColor, size: unit * 0.55 * Number($('txt-size').value), opacity: Number($('txt-opacity').value), outline: $('txt-outline').checked, rot: 0 });
  }

  function removeSelected() {
    if (!selected) return;
    state.items = state.items.filter((i) => i !== selected);
    selected = null; syncSelectionUI(); commit();
  }
  function duplicateSelected() {
    if (!selected) return;
    const copy = { ...selected, x: selected.x + unit * 0.35, y: selected.y + unit * 0.35 };
    state.items.push(copy);
    selected = copy; syncSelectionUI(); commit();
  }
  function bringFront() {
    if (!selected) return;
    state.items = state.items.filter((i) => i !== selected).concat(selected);
    commit();
  }

  // ---------- pointer: geser, ubah ukuran/putar, cubit dua jari, coret ----------
  const pointers = new Map();
  let action = null; // { kind, ... }

  function toCanvas(e) {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * canvas.width, y: ((e.clientY - r.top) / r.height) * canvas.height };
  }
  function hitItem(pt) {
    for (let i = state.items.length - 1; i >= 0; i--) {
      const it = state.items[i];
      const { w, h } = itemSize(it);
      const dx = pt.x - it.x, dy = pt.y - it.y;
      const cos = Math.cos(-it.rot), sin = Math.sin(-it.rot);
      const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
      const pad = 6 * px();
      if (Math.abs(lx) <= (w * it.scale) / 2 + pad && Math.abs(ly) <= (h * it.scale) / 2 + pad) return it;
    }
    return null;
  }
  const near = (a, b, r) => Math.hypot(a.x - b.x, a.y - b.y) <= r;

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    const pt = toCanvas(e);
    pointers.set(e.pointerId, pt);

    if (tab === 'draw') {
      if (pointers.size > 1) return;
      const t = Drawing.TOOLS[drawTool];
      liveStroke = { tool: drawTool, color: drawColor, width: t.width * drawSize * (unit / 100), points: [[pt.x, pt.y]], seed: Math.floor(Math.random() * 1e6) + 1 };
      request();
      return;
    }

    // dua jari pada item terpilih → cubit untuk ukuran & putar
    if (pointers.size === 2 && selected) {
      const [a, b] = [...pointers.values()];
      action = { kind: 'pinch', it: selected, d0: Math.hypot(b.x - a.x, b.y - a.y), a0: Math.atan2(b.y - a.y, b.x - a.x), s0: selected.scale, r0: selected.rot };
      return;
    }

    if (selected) {
      const hp = handlePositions(selected), r = 16 * px();
      if (near(pt, hp.del, r)) { removeSelected(); return; }
      if (near(pt, hp.dup, r)) { duplicateSelected(); return; }
      if (near(pt, hp.rot, r)) {
        action = { kind: 'rotate', it: selected, d0: Math.hypot(pt.x - selected.x, pt.y - selected.y), a0: Math.atan2(pt.y - selected.y, pt.x - selected.x), s0: selected.scale, r0: selected.rot };
        return;
      }
    }
    const hit = hitItem(pt);
    selected = hit;
    syncSelectionUI();
    if (hit) action = { kind: 'move', it: hit, dx: pt.x - hit.x, dy: pt.y - hit.y, moved: false };
    request();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const pt = toCanvas(e);
    pointers.set(e.pointerId, pt);
    if (liveStroke) {
      const last = liveStroke.points[liveStroke.points.length - 1];
      if (Math.hypot(pt.x - last[0], pt.y - last[1]) > 1.5) { liveStroke.points.push([pt.x, pt.y]); request(); }
      return;
    }
    if (!action) return;
    const it = action.it;
    if (action.kind === 'move') {
      it.x = pt.x - action.dx; it.y = pt.y - action.dy; action.moved = true;
    } else if (action.kind === 'rotate') {
      const d = Math.hypot(pt.x - it.x, pt.y - it.y);
      it.scale = Math.min(8, Math.max(0.15, action.s0 * (d / action.d0)));
      it.rot = action.r0 + Math.atan2(pt.y - it.y, pt.x - it.x) - action.a0;
      action.moved = true;
    } else if (action.kind === 'pinch' && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      it.scale = Math.min(8, Math.max(0.15, action.s0 * (Math.hypot(b.x - a.x, b.y - a.y) / action.d0)));
      it.rot = action.r0 + Math.atan2(b.y - a.y, b.x - a.x) - action.a0;
      action.moved = true;
    }
    request();
  });

  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (liveStroke) {
      state.strokes.push(liveStroke);
      liveStroke = null;
      commit();
      return;
    }
    if (action && action.moved && pointers.size === 0) commit();
    if (pointers.size === 0) action = null;
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  // ---------- panel: tab ----------
  document.querySelectorAll('#deco-tabs button').forEach((b) => {
    b.onclick = () => setTab(b.dataset.tab);
  });
  function setTab(t) {
    tab = t;
    document.querySelectorAll('#deco-tabs button').forEach((x) => x.classList.toggle('on', x.dataset.tab === t));
    document.querySelectorAll('.deco-pane').forEach((p) => p.classList.toggle('on', p.id === 'pane-' + t));
    canvas.classList.toggle('drawing', t === 'draw');
    if (t === 'draw') { selected = null; syncSelectionUI(); }
    if (t === 'mine') renderMine();
    request();
  }

  // ---------- panel: stiker ----------
  function renderCats() {
    const row = $('sticker-cats');
    row.innerHTML = '';
    STICKER_CATS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c.name;
      b.className = c.id === currentCat ? 'on' : '';
      b.onclick = () => { currentCat = c.id; renderCats(); renderStickers(); };
      row.appendChild(b);
    });
  }
  function renderStickers() {
    const grid = $('sticker-grid');
    grid.innerHTML = '';
    grid.classList.toggle('words', currentCat === 'words');
    const cat = STICKER_CATS.find((c) => c.id === currentCat);
    (cat.emoji || []).forEach((ch) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'stk'; b.textContent = ch;
      b.onclick = () => addEmoji(ch);
      grid.appendChild(b);
    });
    (cat.shapes || []).forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'stk';
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const g = c.getContext('2d'); g.translate(32, 32); drawShape(g, s.shape, s.color, 50);
      b.appendChild(c);
      b.onclick = () => addShape(s.shape, s.color);
      grid.appendChild(b);
    });
    (cat.words || []).forEach((w) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'stk word';
      b.textContent = w.text;
      b.style.color = w.color;
      b.style.font = FONTS[w.font](20);
      b.onclick = () => addWord(w);
      grid.appendChild(b);
    });
  }

  // ---------- panel: coret ----------
  function renderDrawTools() {
    const row = $('draw-tools');
    row.innerHTML = '';
    Object.entries(Drawing.TOOLS).forEach(([id, t]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = id === drawTool ? 'on' : '';
      b.innerHTML = `<span>${t.icon}</span>${t.name}`;
      b.onclick = () => { drawTool = id; renderDrawTools(); };
      row.appendChild(b);
    });
  }
  function swatches(boxId, get, set) {
    const box = $(boxId);
    const paint = () => {
      box.innerHTML = '';
      COLORS.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sw' + (get() === c ? ' on' : '');
        b.style.background = c;
        b.onclick = () => { set(c); paint(); };
        box.appendChild(b);
      });
      const pick = document.createElement('input');
      pick.type = 'color'; pick.value = get(); pick.title = 'Warna lain';
      pick.oninput = () => { set(pick.value); };
      pick.onchange = () => paint();
      box.appendChild(pick);
    };
    paint();
    return paint;
  }
  swatches('draw-colors', () => drawColor, (c) => { drawColor = c; });
  $('draw-size').oninput = () => { drawSize = Number($('draw-size').value); };
  $('draw-clear').onclick = () => {
    if (!state.strokes.length) return;
    state.strokes = []; commit();
  };

  // ---------- panel: teks ----------
  const paintTxtColors = swatches('txt-colors', () => txtColor, (c) => { txtColor = c; editSelectedText({ color: c }, true); });
  function editSelectedText(changes, final) {
    if (!selected || selected.type !== 'text') return;
    Object.assign(selected, changes);
    if (final) commit(); else request();
  }
  $('txt-input').addEventListener('input', () => editSelectedText({ text: $('txt-input').value || ' ' }));
  $('txt-input').addEventListener('change', () => editSelectedText({}, true));
  $('txt-font').onchange = () => editSelectedText({ font: $('txt-font').value }, true);
  $('txt-size').addEventListener('input', () => editSelectedText({ size: unit * 0.55 * Number($('txt-size').value) }));
  $('txt-size').addEventListener('change', () => editSelectedText({}, true));
  $('txt-opacity').addEventListener('input', () => editSelectedText({ opacity: Number($('txt-opacity').value) }));
  $('txt-opacity').addEventListener('change', () => editSelectedText({}, true));
  $('txt-outline').onchange = () => editSelectedText({ outline: $('txt-outline').checked }, true);
  $('txt-add').onclick = addText;

  // ---------- panel: Stiker Saya ----------
  async function loadMine() {
    const rows = await MyStickers.list();
    myStickers = await Promise.all(rows.map((r) => new Promise((res) => {
      const img = new Image();
      img.onload = () => res({ ...r, img });
      img.onerror = () => res(null);
      img.src = r.src;
    })));
    myStickers = myStickers.filter(Boolean);
  }
  async function renderMine() {
    await loadMine();
    const grid = $('mine-grid');
    grid.innerHTML = '';
    if (!myStickers.length) {
      grid.innerHTML = '<p class="dhint" style="grid-column:1/-1">Belum ada stiker. Upload dulu ya ♡</p>';
      return;
    }
    myStickers.forEach((st) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'stk img';
      b.appendChild(st.img.cloneNode());
      b.onclick = () => addImage(st);
      const x = document.createElement('span');
      x.className = 'x'; x.textContent = '×'; x.title = 'Hapus dari Stiker Saya';
      x.onclick = async (e) => {
        e.stopPropagation();
        if (!confirm('Hapus stiker ini dari koleksi? (Stiker yang sudah ditempel di foto tidak ikut hilang)')) return;
        await MyStickers.remove(st.id);
        renderMine();
      };
      b.appendChild(x);
      grid.appendChild(b);
    });
  }
  $('mine-upload').onclick = () => $('mine-file').click();
  $('mine-file').onchange = async () => {
    const files = [...$('mine-file').files];
    $('mine-file').value = '';
    for (const f of files) { try { await MyStickers.add(f); } catch (_) { alert(`File "${f.name}" tidak bisa dibaca sebagai gambar.`); } }
    renderMine();
  };

  // ---------- panel: item terpilih ----------
  function syncSelectionUI() {
    $('sel-bar').hidden = !selected;
    if (selected && selected.type === 'text') {
      $('txt-input').value = selected.text;
      $('txt-font').value = selected.font;
      $('txt-size').value = selected.size / (unit * 0.55);
      $('txt-opacity').value = selected.opacity;
      $('txt-outline').checked = selected.outline;
      txtColor = selected.color; paintTxtColors();
    }
  }
  $('sel-del').onclick = removeSelected;
  $('sel-dup').onclick = duplicateSelected;
  $('sel-front').onclick = bringFront;

  // ---------- buka / tutup ----------
  async function open() {
    if (st.phase !== 'done') return;
    L = LAYOUTS[st.layout];
    unit = Math.min(L.w, L.h) * 0.16;
    try { await document.fonts.ready; } catch (_) {}
    base = compose(document.createElement('canvas'), L, 1, finalSrc, -1, { noDeco: true });
    canvas.width = L.w; canvas.height = L.h;
    openSnapshot = snapshot();
    history = [snapshot()]; hIndex = 0;
    selected = null;
    updateHistoryButtons(); syncSelectionUI();
    renderCats(); renderStickers(); renderDrawTools();
    $('deco').hidden = false;
    document.body.style.overflow = 'hidden';
    setTab(tab);
    request();
  }
  function close() {
    $('deco').hidden = true;
    document.body.style.overflow = '';
    selected = null;
    base = null;
  }
  $('deco-done').onclick = () => {
    close();
    $('status').textContent = state.items.length || state.strokes.length
      ? '✨ Dekorasi tersimpan! Ikut ke PNG, GIF Live & Print.'
      : '🎉 Jadi! Hias dulu dengan ✨ Dekorasi, atau langsung download.';
  };
  $('deco-cancel').onclick = () => {
    if (hIndex > 0 && !confirm('Batalkan semua perubahan dekorasi sejak editor dibuka?')) return;
    restore(openSnapshot);
    close();
  };
  $('deco-undo').onclick = () => { if (hIndex > 0) { hIndex--; restore(history[hIndex]); updateHistoryButtons(); syncSelectionUI(); request(); } };
  $('deco-redo').onclick = () => { if (hIndex < history.length - 1) { hIndex++; restore(history[hIndex]); updateHistoryButtons(); syncSelectionUI(); request(); } };
  $('deco-reset').onclick = () => {
    if (!state.items.length && !state.strokes.length) return;
    if (!confirm('Hapus semua stiker, coretan, dan teks?')) return;
    state.items = []; state.strokes = []; selected = null; syncSelectionUI(); commit();
  };
  $('btn-decorate').onclick = open;

  document.addEventListener('keydown', (e) => {
    if ($('deco').hidden) return;
    const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); $(e.shiftKey ? 'deco-redo' : 'deco-undo').click(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); $('deco-redo').click(); }
    else if (!typing && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); removeSelected(); }
    else if (!typing && e.code === 'Space') e.preventDefault(); // jangan memicu kamera
  }, true);
  window.addEventListener('resize', request);

  return {
    draw,
    open,
    reset() { state.items = []; state.strokes = []; state.version++; selected = null; },
    isEmpty: () => !state.items.length && !state.strokes.length,
  };
})();
window.Deco = Deco; // dipakai script.js (compose, reset)
