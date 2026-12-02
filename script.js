/* =========================================================
   DATA: LAYOUT, FILTER, FRAME
   ========================================================= */
const LAYOUTS = {
  strip3:  { name: 'Strip 3', w: 600, h: 1800, cols: 1, rows: 3, pad: 40, gap: 30, top: 40, bottom: 230 },
  strip4:  { name: 'Strip 4', w: 600, h: 1800, cols: 1, rows: 4, pad: 40, gap: 28, top: 40, bottom: 230 },
  grid4:   { name: 'Grid 2×2', w: 1200, h: 1500, cols: 2, rows: 2, pad: 44, gap: 32, top: 44, bottom: 250 },
  grid6:   { name: 'Grid 2×3', w: 1200, h: 1800, cols: 2, rows: 3, pad: 44, gap: 30, top: 44, bottom: 250 },
  double8: { name: 'Double Strip', w: 1200, h: 1800, cols: 2, rows: 4, pad: 40, gap: 26, top: 40, bottom: 240 },
  grid9:   { name: 'Grid 3×3', w: 1500, h: 1800, cols: 3, rows: 3, pad: 44, gap: 26, top: 44, bottom: 260 },
  single:  { name: 'Polaroid', w: 1000, h: 1220, cols: 1, rows: 1, pad: 50, gap: 0, top: 50, bottom: 260 },
};
const SLIDE_LAYOUT = { w: 600, h: 760, cols: 1, rows: 1, pad: 34, gap: 0, top: 34, bottom: 170 };

const FILTERS = {
  normal:  { name: 'Normal', css: 'none', sw: '#e8e8e8' },
  glow:    { name: 'Glow', css: 'brightness(1.1) contrast(0.94) saturate(1.15)', tint: 'rgba(255,220,230,0.12)', sw: 'linear-gradient(135deg,#ffe4ec,#fff6e0)' },
  korea:   { name: 'Korean', css: 'brightness(1.14) contrast(0.88) saturate(0.9)', tint: 'rgba(255,255,255,0.10)', sw: 'linear-gradient(135deg,#ffffff,#eef3ff)' },
  pink:    { name: 'Soft Pink', css: 'brightness(1.07) saturate(1.15) hue-rotate(-8deg)', tint: 'rgba(255,140,190,0.16)', sw: 'linear-gradient(135deg,#ffc2dc,#ffe6f1)' },
  vintage: { name: 'Vintage', css: 'sepia(0.45) contrast(1.05) brightness(1.05) saturate(1.2)', vignette: 0.35, sw: 'linear-gradient(135deg,#d9b38c,#f3e0c3)' },
  film:    { name: 'Retro Film', css: 'sepia(0.22) contrast(1.12) saturate(0.85) brightness(1.02)', tint: 'rgba(255,190,120,0.08)', vignette: 0.45, grain: 0.12, sw: 'linear-gradient(135deg,#8a7a63,#d8c6a3)' },
  bw:      { name: 'Hitam Putih', css: 'grayscale(1) contrast(1.18) brightness(1.03)', vignette: 0.3, sw: 'linear-gradient(135deg,#222,#ddd)' },
  cool:    { name: 'Cool Blue', css: 'saturate(1.1) brightness(1.04) hue-rotate(8deg)', tint: 'rgba(120,180,255,0.15)', sw: 'linear-gradient(135deg,#9cc9ff,#e1f0ff)' },
  sunset:  { name: 'Sunset', css: 'sepia(0.18) saturate(1.45) brightness(1.04)', tint: 'rgba(255,140,60,0.14)', sw: 'linear-gradient(135deg,#ff9a5a,#ffd36b)' },
  drama:   { name: 'Drama', css: 'contrast(1.4) saturate(1.3) brightness(0.96)', vignette: 0.4, sw: 'linear-gradient(135deg,#3d1a5a,#ff4f81)' },
};

// group   : kelompok di menu
// bg      : warna polos atau array gradasi
// font    : serif (elegan) | sans (modern/K-Pop) | script (lucu)
// inset   : garis tipis di dalam tepi frame
// border  : bingkai di sekeliling tiap foto { c: warna, w: tebal }
// orn     : ornamen → none | sparkle | bokeh | emoji
const FRAMES = {
  // ----- ELEGAN -----
  clean:     { group: 'Elegan', name: 'Clean White', bg: '#ffffff', text: '#2b2b2b', sub: '#9a9a9a', font: 'serif', radius: 4, inset: '#e6e6e6', orn: 'none' },
  ivory:     { group: 'Elegan', name: 'Ivory Linen', bg: '#f4eee3', paper: true, text: '#5b4a3a', sub: '#9c8a74', font: 'serif', radius: 3, inset: '#d8cbb5', orn: 'none' },
  sage:      { group: 'Elegan', name: 'Sage', bg: '#dfe5d9', paper: true, text: '#46573f', sub: '#7d8d75', font: 'serif', radius: 3, orn: 'none' },
  rose:      { group: 'Elegan', name: 'Dusty Rose', bg: '#ecdad4', paper: true, text: '#86554d', sub: '#ad8780', font: 'serif', radius: 3, orn: 'none' },
  mocha:     { group: 'Elegan', name: 'Mocha', bg: '#c9b39c', paper: true, text: '#3f2d22', sub: '#6e5747', font: 'serif', radius: 3, orn: 'none' },
  midnight:  { group: 'Elegan', name: 'Midnight Gold', bg: '#1c2230', text: '#d9bc7f', sub: '#a8926a', font: 'serif', radius: 3, inset: '#8a7650', orn: 'none', dark: true },
  noir:      { group: 'Elegan', name: 'Noir', bg: '#0e0e0e', text: '#f3f3f3', sub: '#8d8d8d', font: 'sans', radius: 2, orn: 'none', dark: true },
  film:      { group: 'Elegan', name: 'Film Strip', bg: '#141414', text: '#f2f2f2', sub: '#9a9a9a', font: 'sans', radius: 2, film: true, orn: 'none', dark: true },

  // ----- K-POP -----
  photocard: { group: 'K-Pop', name: 'Photocard Holo', bg: ['#ffd9ea', '#e7dcff', '#d3efff', '#dbfff1', '#fff0d9'], text: '#5d4f86', sub: '#8c80ad', font: 'sans', radius: 22, border: { c: '#ffffff', w: 10 }, orn: 'sparkle', ornColors: ['#ffffff', '#ffffff', '#c9b8ff'], kdate: true },
  pinkblack: { group: 'K-Pop', name: 'Pink × Black', bg: '#0c0c0c', text: '#ff7fbf', sub: '#d9d9d9', font: 'sans', radius: 6, inset: '#ff4fa3', border: { c: '#ff4fa3', w: 3 }, orn: 'sparkle', ornColors: ['#ff4fa3', '#ffffff'], kdate: true, dark: true },
  lightstick:{ group: 'K-Pop', name: 'Lightstick Night', bg: ['#140a33', '#3a1878', '#5a2aa8'], text: '#efe6ff', sub: '#b9a6e6', font: 'sans', radius: 14, border: { c: 'rgba(255,255,255,0.85)', w: 4 }, orn: 'bokeh', ornColors: ['#b388ff', '#ff8ad8', '#7fd4ff'], glow: '#b388ff', kdate: true, dark: true },
  y2k:       { group: 'K-Pop', name: 'Y2K Chrome', bg: ['#f3f5fa', '#cdd5e6', '#ffffff', '#b9c4dc', '#eef1f8'], text: '#26335e', sub: '#6d7aa3', font: 'sans', radius: 12, border: { c: '#ffffff', w: 6 }, orn: 'sparkle', ornColors: ['#6f8fff', '#ffffff', '#b9c8ff'], kdate: true },
  mint:      { group: 'K-Pop', name: 'Fresh Mint', bg: ['#dff6ee', '#f7fffc'], text: '#2c6e5b', sub: '#6fa595', font: 'sans', radius: 16, border: { c: '#ffffff', w: 8 }, orn: 'sparkle', ornColors: ['#7fd8bb', '#ffffff'], kdate: true },
  babyblue:  { group: 'K-Pop', name: 'Baby Blue', bg: ['#d6e9ff', '#f3f8ff'], text: '#3c5f96', sub: '#7d97c0', font: 'sans', radius: 16, border: { c: '#ffffff', w: 8 }, orn: 'sparkle', ornColors: ['#8fb8ff', '#ffffff'], kdate: true },

  // ----- LUCU -----  (pattern: dots | hearts | gingham | checker | stripes | waves | paws | stars | petals | rainbow | confetti)
  pinkLove:  { group: 'Lucu', name: 'Pink Love', bg: ['#ffc9de', '#ffe9f2'], pattern: 'hearts', pc: '#ffffff', border: { c: '#ffffff', w: 8 }, text: '#e0487f', sub: '#e07fa3', font: 'round', radius: 18, orn: 'emoji', deco: ['💖', '🎀', '💕', '🌸', '✨'] },
  kawaii:    { group: 'Lucu', name: 'Teddy Bakery', bg: ['#ffe8cf', '#fff6e9'], pattern: 'dots', pc: '#ffd7ad', border: { c: '#ffffff', w: 8 }, text: '#a0612b', sub: '#c08a5a', font: 'round', radius: 18, orn: 'emoji', deco: ['🧸', '🍰', '🍪', '🥐', '🍓'] },
  picnic:    { group: 'Lucu', name: 'Strawberry Picnic', bg: '#fff7f2', pattern: 'gingham', pc: 'rgba(232,74,95,0.22)', border: { c: '#ffffff', w: 9 }, text: '#d6394f', sub: '#e0707f', font: 'round', radius: 14, orn: 'emoji', deco: ['🍓', '🧺', '🌼', '🍒', '🥪'] },
  checker:   { group: 'Lucu', name: 'Lilac Checker', bg: '#f3e9ff', pattern: 'checker', pc: '#e2d0ff', border: { c: '#ffffff', w: 8 }, text: '#7b4fc9', sub: '#a083d6', font: 'round', radius: 16, orn: 'emoji', deco: ['🦋', '💜', '✨', '🔮', '🫧'] },
  candy:     { group: 'Lucu', name: 'Candy Stripe', bg: '#ffffff', pattern: 'stripes', pc: '#ffd0e4', border: { c: '#ffffff', w: 9 }, text: '#e4508f', sub: '#ef89b5', font: 'round', radius: 18, orn: 'emoji', deco: ['🍭', '🍬', '🧁', '🍩', '🍡'] },
  ocean:     { group: 'Lucu', name: 'Ocean Summer', bg: ['#bfe9ff', '#e8f8ff'], pattern: 'waves', pc: 'rgba(255,255,255,0.75)', border: { c: '#ffffff', w: 8 }, text: '#1f7fb8', sub: '#5aa7d4', font: 'round', radius: 16, orn: 'emoji', deco: ['🐚', '🐠', '🌊', '☀️', '🦀', '🐬'] },
  kitty:     { group: 'Lucu', name: 'Kitty Cafe', bg: '#fbf1e4', pattern: 'paws', pc: 'rgba(196,140,98,0.22)', border: { c: '#ffffff', w: 8 }, text: '#9b6340', sub: '#c08f6d', font: 'round', radius: 18, orn: 'emoji', deco: ['🐱', '☕', '🍩', '🐾', '🧶'] },
  bunny:     { group: 'Lucu', name: 'Bunny Garden', bg: ['#e2f7e8', '#fbfff8'], pattern: 'dots', pc: '#c9eed4', border: { c: '#ffffff', w: 8 }, text: '#3f9460', sub: '#74b48b', font: 'round', radius: 18, orn: 'emoji', deco: ['🐰', '🥕', '🌷', '🍀', '🐣'] },
  lemon:     { group: 'Lucu', name: 'Sunny Lemon', bg: ['#fff4b8', '#fffbe6'], pattern: 'dots', pc: '#ffe56b', border: { c: '#ffffff', w: 8 }, text: '#c98a00', sub: '#d9a93a', font: 'round', radius: 18, orn: 'emoji', deco: ['🍋', '🌻', '☀️', '🐝', '🍊'] },
  sakura:    { group: 'Lucu', name: 'Sakura', bg: ['#ffe4ee', '#fff7fa'], pattern: 'petals', pc: '#ffb7cf', border: { c: '#ffffff', w: 8 }, text: '#cf5a86', sub: '#e08aab', font: 'script', radius: 16, orn: 'emoji', deco: ['🌸', '🍡', '🎐', '🌸'] },
  rainbow:   { group: 'Lucu', name: 'Rainbow Cloud', bg: ['#fdf0ff', '#eef7ff'], pattern: 'rainbow', border: { c: '#ffffff', w: 8 }, text: '#8a6bd1', sub: '#a993de', font: 'round', radius: 20, orn: 'emoji', deco: ['🌈', '☁️', '⭐', '🦄', '💫'] },
  space:     { group: 'Lucu', name: 'Space Buddy', bg: ['#1b1d4a', '#2d2470'], pattern: 'stars', pc: '#ffffff', border: { c: '#ffd86b', w: 6 }, text: '#ffd86b', sub: '#c9c2ff', font: 'round', radius: 18, orn: 'emoji', deco: ['🪐', '🚀', '⭐', '👽', '🌙'], dark: true },
  christmas: { group: 'Lucu', name: 'Christmas', bg: ['#c8323c', '#8e1d26'], pattern: 'dots', pc: '#ffffff', border: { c: '#fff8ec', w: 8 }, text: '#ffffff', sub: '#ffe2d2', font: 'round', radius: 16, orn: 'emoji', deco: ['🎄', '❄️', '🎁', '⭐', '⛄'], dark: true },
  newyear:   { group: 'Lucu', name: 'Tahun Baru', bg: ['#141c3a', '#2a1f4f'], pattern: 'confetti', border: { c: '#f1cf72', w: 6 }, text: '#f1cf72', sub: '#d8d2f0', font: 'round', radius: 14, orn: 'emoji', deco: ['🎆', '🥂', '🎉', '✨', '🎇'], dark: true },

  // ----- CUSTOM (diubah lewat editor) -----
  custom:    { group: 'Custom', name: 'Buat Sendiri', isCustom: true, bg: ['#ffe1ec', '#fff4d6'], pattern: 'dots', pc: 'rgba(255,255,255,0.8)', border: { c: '#ffffff', w: 8 }, text: '#e0487f', sub: '#e0487f', font: 'round', radius: 18, orn: 'emoji', deco: ['🎂', '🎈', '🎉', '🎁', '🥳'], title: 'Happy Birthday!', subtitle: '' },
};

/* =========================================================
   STATE
   ========================================================= */
const $ = (id) => document.getElementById(id);
const video = $('video');
const st = {
  layout: 'strip4', filter: 'korea', frame: 'clean',
  phase: 'idle',      // idle | shooting | done
  current: 0,         // slot yang sedang difoto
  shots: [],          // foto resolusi penuh (tanpa filter)
  bursts: [],         // 8 frame kecil per foto, untuk GIF Live
  seed: 1,
  busy: false,
};
const BURST_FRAMES = 8;

/* =========================================================
   KAMERA
   ========================================================= */
async function startCamera() {
  const msg = $('cam-msg');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    msg.style.display = 'grid';
    msg.textContent = 'Browser ini tidak mendukung kamera. Buka dengan Google Chrome atau Microsoft Edge.';
    $('btn-start').disabled = true;
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1920 }, height: { ideal: 1080 }, facingMode: 'user' }, audio: false });
    video.srcObject = stream;
    await video.play();
  } catch (e) {
    msg.style.display = 'grid';
    msg.innerHTML = '📷 Kamera belum bisa dibuka.<br><small>Klik ikon kamera di address bar → <b>Allow / Izinkan</b>, lalu refresh (F5).<br>Pastikan kamera tidak sedang dipakai Zoom/Teams.</small>';
    $('btn-start').disabled = true;
  }
}

/* =========================================================
   UTILITAS
   ========================================================= */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const nextFrame = () => new Promise((r) => setTimeout(r, 0));

function slotRects(L) {
  const sw = (L.w - L.pad * 2 - L.gap * (L.cols - 1)) / L.cols;
  const sh = (L.h - L.top - L.bottom - L.gap * (L.rows - 1)) / L.rows;
  const rects = [];
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    rects.push({ x: L.pad + c * (sw + L.gap), y: L.top + r * (sh + L.gap), w: sw, h: sh });
  }
  return rects;
}
const slotAspect = () => { const r = slotRects(LAYOUTS[st.layout])[0]; return r.w / r.h; };

function rng(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

let noiseCanvas = null;
function grainFor(ctx) {
  if (!noiseCanvas) {
    noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = noiseCanvas.height = 160;
    const g = noiseCanvas.getContext('2d');
    const img = g.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }
  return ctx.createPattern(noiseCanvas, 'repeat');
}

let audioCtx;
function audio() { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }
function beep(f = 800, d = 0.08, type = 'sine', v = 0.1) {
  if (!$('sound').checked) return;
  try {
    const a = audio(), o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = f; g.gain.value = v;
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + d);
    o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d);
  } catch (_) {}
}
function shutter() {
  if (!$('sound').checked) return;
  try {
    const a = audio(), len = a.sampleRate * 0.12, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = a.createBufferSource(), g = a.createGain();
    g.gain.value = 0.35; src.buffer = buf; src.connect(g).connect(a.destination); src.start();
  } catch (_) {}
}

/* =========================================================
   POTONGAN VIDEO (sama untuk kotak panduan, preview live, dan foto)
   ========================================================= */
function videoCrop(aspect) {
  const vw = video.videoWidth, vh = video.videoHeight;
  const stage = $('stage').getBoundingClientRect();
  const stageAspect = stage.width / stage.height;
  let cw = vw, ch = vh;                      // area video yang terlihat (object-fit: cover)
  if (vw / vh > stageAspect) cw = vh * stageAspect; else ch = vw / stageAspect;
  let sw, sh;                                // potong sesuai bentuk slot (94% area, sama dgn kotak panduan)
  if (aspect > stageAspect) { sw = cw * 0.94; sh = sw / aspect; } else { sh = ch * 0.94; sw = sh * aspect; }
  return { sx: (vw - sw) / 2, sy: (vh - sh) / 2, sw, sh };
}

function captureRaw(aspect, maxW) {
  const { sx, sy, sw, sh } = videoCrop(aspect);
  const outW = Math.round(Math.min(maxW, sw));
  const outH = Math.round(outW / aspect);
  const c = document.createElement('canvas');
  c.width = outW; c.height = outH;
  const ctx = c.getContext('2d');
  if ($('mirror').checked) { ctx.translate(outW, 0); ctx.scale(-1, 1); }
  ctx.drawImage(video, sx, sy, sw, sh, 0, 0, outW, outH);
  return c;
}

function updateGuide() {
  const aspect = slotAspect();
  const stage = $('stage').getBoundingClientRect();
  const sa = stage.width / stage.height;
  let w, h;
  if (aspect > sa) { w = stage.width * 0.94; h = w / aspect; } else { h = stage.height * 0.94; w = h * aspect; }
  const g = $('guide');
  g.style.width = w + 'px'; g.style.height = h + 'px';
  g.style.left = (stage.width - w) / 2 + 'px'; g.style.top = (stage.height - h) / 2 + 'px';
}

function applyLiveFilter() {
  const f = FILTERS[st.filter];
  video.style.filter = f.css;
  $('tint').style.background = f.tint || 'transparent';
  $('vignette').style.background = f.vignette ? `radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,${f.vignette}) 100%)` : 'transparent';
  video.classList.toggle('mirror', $('mirror').checked);
  const L = LAYOUTS[st.layout];
  $('badge').textContent = `${slotRects(L).length} foto · ${L.name} · ${FRAMES[st.frame].name}`;
  updateGuide();
}

/* =========================================================
   MENGGAMBAR FRAME
   ========================================================= */
function drawCover(ctx, img, x, y, w, h) {
  const ia = img.width / img.height, ta = w / h;
  let sw = img.width, sh = img.height;
  if (ia > ta) sw = img.height * ta; else sh = img.width / ta;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

// src: canvas foto | 'live' (video langsung) | null (slot kosong)
function drawSlot(ctx, src, r, f, index, active, fr) {
  const radius = Math.min(fr.radius, Math.min(r.w, r.h) / 2);
  ctx.save();
  roundRect(ctx, r.x, r.y, r.w, r.h, radius);
  ctx.clip();
  if (src === 'live' && video.videoWidth) {
    ctx.filter = f.css;
    const { sx, sy, sw, sh } = videoCrop(r.w / r.h);
    if ($('mirror').checked) {
      ctx.save();
      ctx.translate(r.x + r.w, r.y); ctx.scale(-1, 1);
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, r.w, r.h);
      ctx.restore();
    } else {
      ctx.drawImage(video, sx, sy, sw, sh, r.x, r.y, r.w, r.h);
    }
    ctx.filter = 'none';
    applyEffects(ctx, r, f);
  } else if (src && src !== 'live') {
    ctx.filter = f.css;
    drawCover(ctx, src, r.x, r.y, r.w, r.h);
    ctx.filter = 'none';
    applyEffects(ctx, r, f);
  } else {
    ctx.fillStyle = fr.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.fillStyle = fr.dark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.25)';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `500 ${Math.min(r.w, r.h) * 0.26}px "Montserrat","Segoe UI",sans-serif`;
    ctx.fillText(String(index + 1), r.x + r.w / 2, r.y + r.h / 2);
  }
  ctx.restore();
  if (active) {
    ctx.save();
    ctx.lineWidth = Math.max(4, r.w * 0.015);
    ctx.strokeStyle = fr.dark ? '#ffffff' : '#e0457b';
    ctx.setLineDash([r.w * 0.05, r.w * 0.03]);
    roundRect(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, radius + 4);
    ctx.stroke();
    ctx.restore();
  }
}

function applyEffects(ctx, r, f) {
  if (f.tint) { ctx.fillStyle = f.tint; ctx.fillRect(r.x, r.y, r.w, r.h); }
  if (f.vignette) {
    const g = ctx.createRadialGradient(r.x + r.w / 2, r.y + r.h / 2, Math.min(r.w, r.h) * 0.35, r.x + r.w / 2, r.y + r.h / 2, Math.max(r.w, r.h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(0,0,0,${f.vignette})`);
    ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
  }
  if (f.grain) {
    ctx.globalAlpha = f.grain;
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = grainFor(ctx);
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

function fillBg(ctx, L, bg) {
  if (Array.isArray(bg)) {
    const g = ctx.createLinearGradient(0, 0, L.w, L.h);
    bg.forEach((c, i) => g.addColorStop(i / (bg.length - 1), c));
    ctx.fillStyle = g;
  } else ctx.fillStyle = bg;
  ctx.fillRect(0, 0, L.w, L.h);
}

function drawBackground(ctx, L, fr) {
  fillBg(ctx, L, fr.bg);
  if (fr.paper) { // tekstur kertas halus
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = grainFor(ctx);
    ctx.fillRect(0, 0, L.w, L.h);
    ctx.restore();
  }
  if (fr.pattern) drawPattern(ctx, L, fr);
  if (fr.orn === 'bokeh') { // cahaya lightstick di belakang foto
    const rand = rng(st.seed + 7);
    for (let i = 0; i < 46; i++) {
      const x = rand() * L.w, y = rand() * L.h, r = (0.015 + rand() * 0.05) * L.w;
      const c = fr.ornColors[i % fr.ornColors.length];
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.35 + rand() * 0.4;
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  if (fr.film) {
    ctx.fillStyle = '#f2f2f2';
    for (let y = 16; y < L.h - 10; y += 36) {
      roundRect(ctx, 8, y, 18, 22, 4); ctx.fill();
      roundRect(ctx, L.w - 26, y, 18, 22, 4); ctx.fill();
    }
  }
  if (fr.inset) { // garis tipis elegan di dalam tepi
    const m = Math.min(L.pad, L.top) * 0.42;
    ctx.strokeStyle = fr.inset;
    ctx.lineWidth = Math.max(1.5, L.w * 0.0025);
    ctx.strokeRect(m, m, L.w - m * 2, L.h - m * 2);
  }
}

function heart(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.45, y - s, x, y - s * 0.45);
  ctx.bezierCurveTo(x + s * 0.45, y - s, x + s, y - s * 0.3, x, y + s * 0.35);
  ctx.fill();
}

function drawPattern(ctx, L, fr) {
  const t = fr.pattern, c = fr.pc;
  ctx.save();
  const rand = rng(st.seed + 3);
  if (t === 'dots') {
    ctx.fillStyle = c; ctx.globalAlpha = 0.7;
    for (let y = 18, row = 0; y < L.h; y += 46, row++) for (let x = row % 2 ? 18 : 41; x < L.w; x += 46) { ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill(); }
  } else if (t === 'hearts') {
    ctx.fillStyle = c; ctx.globalAlpha = 0.75;
    for (let y = 30, row = 0; y < L.h; y += 62, row++) for (let x = row % 2 ? 30 : 61; x < L.w; x += 62) heart(ctx, x, y, 11);
  } else if (t === 'gingham') {
    ctx.fillStyle = c; const g = 44;
    for (let x = 0; x < L.w; x += g * 2) ctx.fillRect(x, 0, g, L.h);
    for (let y = 0; y < L.h; y += g * 2) ctx.fillRect(0, y, L.w, g);
  } else if (t === 'checker') {
    ctx.fillStyle = c; const g = 50;
    for (let y = 0, r = 0; y < L.h; y += g, r++) for (let x = (r % 2) * g; x < L.w; x += g * 2) ctx.fillRect(x, y, g, g);
  } else if (t === 'stripes') {
    ctx.strokeStyle = c; ctx.lineWidth = 26;
    for (let k = -L.h; k < L.w + L.h; k += 64) { ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + L.h, L.h); ctx.stroke(); }
  } else if (t === 'waves') {
    ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let y = 40; y < L.h; y += 70) { ctx.beginPath(); for (let x = 0; x <= L.w; x += 8) ctx.lineTo(x, y + Math.sin(x / 26) * 9); ctx.stroke(); }
  } else if (t === 'paws') {
    ctx.fillStyle = c;
    for (let y = 40, row = 0; y < L.h; y += 96, row++) for (let x = row % 2 ? 40 : 100; x < L.w; x += 120) {
      ctx.save(); ctx.translate(x, y); ctx.rotate((rand() - 0.5) * 0.9);
      ctx.beginPath(); ctx.ellipse(0, 6, 13, 11, 0, 0, Math.PI * 2); ctx.fill();
      [[-14, -8], [-5, -16], [5, -16], [14, -8]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 5, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    }
  } else if (t === 'stars') {
    ctx.fillStyle = c;
    for (let i = 0; i < L.w * L.h / 9000; i++) { ctx.globalAlpha = 0.3 + rand() * 0.7; ctx.beginPath(); ctx.arc(rand() * L.w, rand() * L.h, 0.8 + rand() * 2.2, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 0.9;
    for (let i = 0; i < 10; i++) sparkle(ctx, rand() * L.w, rand() * L.h, 6 + rand() * 8);
  } else if (t === 'petals') {
    ctx.fillStyle = c;
    for (let i = 0; i < L.w * L.h / 14000; i++) {
      ctx.save(); ctx.translate(rand() * L.w, rand() * L.h); ctx.rotate(rand() * Math.PI);
      ctx.globalAlpha = 0.45 + rand() * 0.4;
      const s = 6 + rand() * 7;
      ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  } else if (t === 'rainbow') {
    const cols = ['#ffb3c7', '#ffd6a5', '#fdffb6', '#caffbf', '#a0c4ff', '#cdb4ff'];
    ctx.lineWidth = 12; ctx.globalAlpha = 0.85;
    const arcs = [[0, L.h * 0.02], [L.w, L.h * 0.55], [0, L.h - L.bottom * 0.2]];
    arcs.forEach(([ax, ay], k) => cols.forEach((col, i) => {
      ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(ax, ay, L.w * 0.16 + i * 12, 0, Math.PI * 2); ctx.stroke();
    }));
    ctx.globalAlpha = 1; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 7; i++) { const x = rand() * L.w, y = rand() * L.h, r = 16 + rand() * 12;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.arc(x + r, y + 4, r * 0.8, 0, Math.PI * 2); ctx.arc(x - r, y + 6, r * 0.7, 0, Math.PI * 2); ctx.fill(); }
  } else if (t === 'confetti') {
    const cols = ['#f1cf72', '#ff8fb8', '#8fd3ff', '#b6f0a8', '#ffffff'];
    for (let i = 0; i < L.w * L.h / 5000; i++) {
      ctx.save(); ctx.translate(rand() * L.w, rand() * L.h); ctx.rotate(rand() * Math.PI);
      ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = 0.55 + rand() * 0.4;
      if (i % 3) ctx.fillRect(-6, -2.5, 12, 5); else { ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  }
  ctx.restore();
}

function sparkle(ctx, x, y, s) { // bintang 4 sudut ✦
  ctx.beginPath();
  ctx.moveTo(x, y - s);
  ctx.quadraticCurveTo(x + s * 0.12, y - s * 0.12, x + s, y);
  ctx.quadraticCurveTo(x + s * 0.12, y + s * 0.12, x, y + s);
  ctx.quadraticCurveTo(x - s * 0.12, y + s * 0.12, x - s, y);
  ctx.quadraticCurveTo(x - s * 0.12, y - s * 0.12, x, y - s);
  ctx.fill();
}

function drawOrnaments(ctx, L, fr, rects) {
  if (fr.orn === 'sparkle') {
    const rand = rng(st.seed);
    const base = Math.min(L.w / (8 + L.cols * 6), 46);
    const spots = [];
    rects.forEach((r, i) => {
      if (i % 2) return;
      const corner = Math.floor(rand() * 4);
      const x = corner % 2 ? r.x + r.w : r.x, y = corner < 2 ? r.y : r.y + r.h;
      spots.push([x, y, base]);
      spots.push([x + (corner % 2 ? -1 : 1) * base * 1.3, y + (corner < 2 ? 1 : -1) * base * 1.1, base * 0.45]);
    });
    const capY = L.h - L.bottom;
    spots.push([L.pad + base * 0.6, capY + L.bottom * 0.3, base * 0.6]);
    spots.push([L.w - L.pad - base * 0.6, capY + L.bottom * 0.62, base * 0.5]);
    spots.forEach(([x, y, s], i) => {
      ctx.fillStyle = fr.ornColors[i % fr.ornColors.length];
      ctx.shadowColor = 'rgba(255,255,255,0.8)'; ctx.shadowBlur = s * 0.6;
      sparkle(ctx, x, y, s);
    });
    ctx.shadowBlur = 0;
  } else if (fr.orn === 'emoji') {
    const rand = rng(st.seed);
    const size = Math.min(L.w / (L.cols === 1 ? 12 : 9 + L.cols * 2), 90);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const spots = [];
    rects.forEach((r, i) => {
      const corners = [[r.x + 6, r.y + 6], [r.x + r.w - 6, r.y + 6], [r.x + 6, r.y + r.h - 6], [r.x + r.w - 6, r.y + r.h - 6]];
      const k = Math.floor(rand() * 4);
      spots.push([corners[k][0], corners[k][1], size * (0.9 + rand() * 0.4)]);
      if (i % 2 === 0) spots.push([corners[(k + 3) % 4][0], corners[(k + 3) % 4][1], size * (0.7 + rand() * 0.3)]);
    });
    const capY = L.h - L.bottom;
    spots.push([L.pad * 1.1, capY + L.bottom * 0.5, size * 0.9]);
    spots.push([L.w - L.pad * 1.1, capY + L.bottom * 0.5, size * 0.9]);
    spots.forEach(([x, y, s]) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate((rand() - 0.5) * 0.8);
      ctx.font = `${s}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
      ctx.fillText(fr.deco[Math.floor(rand() * fr.deco.length)], 0, 0);
      ctx.restore();
    });
  }
}

function setSpacing(ctx, px) { if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px'; }

function drawCaption(ctx, L, fr) {
  const capTop = L.h - L.bottom, cx = L.w / 2;
  const text = $('caption').value.trim();
  const subtitle = (fr.subtitle || '').trim();
  const showDate = $('show-date').checked;
  const now = new Date(), p = (n) => String(n).padStart(2, '0');
  const date = fr.kdate
    ? `${now.getFullYear()}.${p(now.getMonth() + 1)}.${p(now.getDate())}`
    : `${p(now.getDate())} · ${p(now.getMonth() + 1)} · ${now.getFullYear()}`;
  const base = Math.min(L.w / 11, 86);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

  const mainFont = (size) =>
    fr.font === 'serif' ? `italic 500 ${size}px "Cormorant Garamond", Georgia, serif`
    : fr.font === 'script' ? `${size * 0.82}px "Pacifico", "Segoe Script", cursive`
    : fr.font === 'round' ? `800 ${size * 0.8}px "Baloo 2", "Segoe UI", sans-serif`
    : `700 ${size * 0.5}px "Montserrat", "Segoe UI", sans-serif`;
  const subFont = (size) =>
    fr.font === 'serif' ? `italic 500 ${size * 0.5}px "Cormorant Garamond", Georgia, serif`
    : fr.font === 'round' ? `700 ${size * 0.42}px "Baloo 2", "Segoe UI", sans-serif`
    : `600 ${size * 0.32}px "Montserrat", "Segoe UI", sans-serif`;
  const fit = (str, fontFn, start) => { let sz = start; ctx.font = fontFn(sz); while (sz > 14 && ctx.measureText(str).width > L.w - L.pad * 2 - 30) { sz -= 2; ctx.font = fontFn(sz); } };

  const items = [];
  if (text) items.push('main');
  if (subtitle) items.push('sub');
  if (showDate) items.push('date');
  const ys = { 1: [0.52], 2: [0.42, 0.72], 3: [0.34, 0.6, 0.82] }[items.length] || [];

  items.forEach((kind, k) => {
    const y = capTop + L.bottom * ys[k];
    if (kind === 'main') {
      const str = fr.font === 'sans' ? text.toUpperCase() : text;
      setSpacing(ctx, fr.font === 'sans' ? base * 0.12 : 0);
      fit(str, mainFont, base);
      ctx.fillStyle = fr.text;
      if (fr.glow) { ctx.shadowColor = fr.glow; ctx.shadowBlur = 22; }
      ctx.fillText(str, cx, y);
      ctx.shadowBlur = 0;
    } else if (kind === 'sub') {
      setSpacing(ctx, fr.font === 'sans' ? base * 0.06 : 0);
      fit(subtitle, subFont, base);
      ctx.fillStyle = fr.sub || fr.text;
      ctx.globalAlpha = 0.9;
      ctx.fillText(subtitle, cx, y);
      ctx.globalAlpha = 1;
    } else {
      const ds = items.length > 1 ? base * 0.3 : base * 0.42;
      ctx.font = `500 ${ds}px "Montserrat", "Segoe UI", sans-serif`;
      setSpacing(ctx, ds * 0.35);
      ctx.fillStyle = items.length > 1 ? (fr.sub || fr.text) : fr.text;
      if (fr.font === 'serif' && items.length === 2 && text) {
        ctx.fillRect(cx - base * 0.35, (capTop + L.bottom * (ys[0] + ys[1]) / 2) + base * 0.02, base * 0.7, Math.max(1.5, base * 0.02));
      }
      ctx.fillText(date, cx, y);
    }
  });
  setSpacing(ctx, 0);
}

// Menyusun satu gambar utuh. getSrc(i) → canvas | 'live' | null
// opts.noDeco = true → tanpa dekorasi (dipakai editor sebagai gambar dasar)
function compose(canvas, L, scale, getSrc, activeIndex = -1, opts = {}) {
  const fr = FRAMES[st.frame], f = FILTERS[st.filter];
  canvas.width = Math.round(L.w * scale);
  canvas.height = Math.round(L.h * scale);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const rects = slotRects(L);
  drawBackground(ctx, L, fr);
  rects.forEach((r, i) => {
    if (fr.border) { // bingkai foto (gaya photocard)
      const bw = fr.border.w;
      ctx.fillStyle = fr.border.c;
      if (fr.glow) { ctx.shadowColor = fr.glow; ctx.shadowBlur = 24; }
      roundRect(ctx, r.x - bw, r.y - bw, r.w + bw * 2, r.h + bw * 2, fr.radius + bw); ctx.fill();
      ctx.shadowBlur = 0;
    }
    drawSlot(ctx, getSrc(i), r, f, i, i === activeIndex, fr);
  });
  drawOrnaments(ctx, L, fr, rects);
  drawCaption(ctx, L, fr);
  // dekorasi (stiker, coretan, teks) dari js/editor.js — hanya untuk layout hasil foto
  if (!opts.noDeco && window.Deco && st.phase === 'done' && L === LAYOUTS[st.layout]) Deco.draw(ctx, L, scale);
  return canvas;
}

/* =========================================================
   PREVIEW FRAME (berjalan terus: slot aktif = kamera live)
   ========================================================= */
const preview = $('preview');
let lastPreview = 0;
function previewLoop(t) {
  requestAnimationFrame(previewLoop);
  if (t - lastPreview < 50) return; // ±20 fps cukup untuk preview
  lastPreview = t;
  const L = LAYOUTS[st.layout];
  const scale = Math.min(1, 520 / L.h);
  if (st.phase === 'done') {
    compose(preview, L, scale, finalSrc);
  } else {
    const active = st.phase === 'shooting' ? st.current : (cameraSlots()[0] ?? -1);
    compose(preview, L, scale, (i) => finalSrc(i) || (i === active ? 'live' : null), st.phase === 'shooting' ? active : -1);
  }
}

// sumber gambar final per slot: gambar sendiri > foto kamera
const finalSrc = (i) => st.shots[i] || null;
const cameraSlots = () => slotRects(LAYOUTS[st.layout]).map((_, i) => i);

/* =========================================================
   FRAME CUSTOM
   ========================================================= */
const PRESETS = {
  birthday: { bg: ['#ffe1ec', '#fff4d6'], pattern: 'dots', pcHex: '#ffffff', text: '#e0487f', font: 'round', orn: 'emoji', deco: '🎂🎈🎉🎁🥳', border: '#ffffff', bw: 8, radius: 18, title: 'Happy Birthday!', subtitle: 'Nama · 25 tahun' },
  anniv:    { bg: ['#f6e3e0', '#fffaf7'], pattern: 'hearts', pcHex: '#f2c4c9', text: '#9b3d4f', font: 'serif', orn: 'emoji', deco: '💍❤️🥂🌹', border: '#ffffff', bw: 6, radius: 6, title: 'Happy Anniversary', subtitle: 'Kamu & Aku · 3 tahun' },
  grad:     { bg: ['#1f2a44', '#34466e'], pattern: 'stars', pcHex: '#ffffff', text: '#f1cf72', font: 'serif', orn: 'emoji', deco: '🎓📜⭐🎉', border: '#f1cf72', bw: 4, radius: 4, title: 'Happy Graduation', subtitle: 'Nama, S.T. · 2026' },
  wedding:  { bg: ['#fbf8f3', '#f1ebe1'], pattern: 'petals', pcHex: '#e3cdb8', text: '#7a6450', font: 'serif', orn: 'sparkle', deco: '', border: '#ffffff', bw: 6, radius: 3, title: 'Just Married', subtitle: 'Nama & Nama' },
  baby:     { bg: ['#dff0ff', '#fff0f6'], pattern: 'dots', pcHex: '#ffffff', text: '#5b8fc9', font: 'round', orn: 'emoji', deco: '🍼👶🧸🎀⭐', border: '#ffffff', bw: 8, radius: 20, title: 'Welcome, Baby!', subtitle: 'Nama Bayi' },
  farewell: { bg: ['#e7f0ea', '#fbfdfb'], pattern: 'stripes', pcHex: '#d6e8dc', text: '#3f7a57', font: 'round', orn: 'emoji', deco: '👋💼✈️🌿🎉', border: '#ffffff', bw: 8, radius: 14, title: 'See You Again!', subtitle: 'Farewell Party' },
  lebaran:  { bg: ['#0f4c3a', '#1d6b52'], pattern: 'stars', pcHex: '#f5d77a', text: '#f5d77a', font: 'serif', orn: 'emoji', deco: '🌙🕌✨🪔', border: '#f5d77a', bw: 4, radius: 6, title: 'Selamat Idul Fitri', subtitle: 'Mohon Maaf Lahir & Batin' },
  blank:    { bg: ['#ffffff', '#ffffff'], pattern: '', pcHex: '#eeeeee', text: '#2b2b2b', font: 'sans', orn: 'none', deco: '', border: '#ffffff', bw: 0, radius: 4, title: '', subtitle: '' },
};

const hexToRgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const isDark = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 110; };
const splitEmoji = (str) => {
  if (window.Intl && Intl.Segmenter) return [...new Intl.Segmenter('id', { granularity: 'grapheme' }).segment(str)].map((x) => x.segment).filter((x) => x.trim());
  return [...str].filter((x) => x.trim());
};
const toHex = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? c : '#ffffff');

// form → objek frame custom
function readEditor() {
  const f = FRAMES.custom;
  const bg1 = $('cf-bg1').value, bg2 = $('cf-bg2').value;
  f.bg = bg1 === bg2 ? bg1 : [bg1, bg2];
  f.text = $('cf-text').value; f.sub = $('cf-text').value;
  f.pattern = $('cf-pattern').value;
  f.pcHex = $('cf-pc').value;
  f.pc = hexToRgba($('cf-pc').value, f.pattern === 'gingham' || f.pattern === 'checker' || f.pattern === 'stripes' ? 0.45 : 0.85);
  f.font = $('cf-font').value;
  f.deco = splitEmoji($('cf-deco').value);
  f.orn = $('cf-orn').value === 'emoji' && !f.deco.length ? 'none' : $('cf-orn').value;
  f.ornColors = [f.text, '#ffffff', hexToRgba(f.text, 0.6)];
  const bw = Number($('cf-bw').value);
  f.border = bw > 0 ? { c: $('cf-border').value, w: bw } : null;
  f.radius = Number($('cf-radius').value);
  f.title = $('cf-title').value;
  f.subtitle = $('cf-subtitle').value;
  f.dark = isDark(bg1);
  $('caption').value = f.title;
}

// objek frame → form
function fillEditor(f) {
  const bg = Array.isArray(f.bg) ? f.bg : [f.bg, f.bg];
  $('cf-bg1').value = toHex(bg[0]); $('cf-bg2').value = toHex(bg[bg.length - 1]);
  $('cf-text').value = toHex(f.text);
  $('cf-pattern').value = f.pattern || '';
  $('cf-pc').value = toHex(f.pcHex || '#ffffff');
  $('cf-font').value = f.font;
  $('cf-orn').value = f.orn;
  $('cf-deco').value = (f.deco || []).join('');
  $('cf-border').value = toHex(f.border ? f.border.c : '#ffffff');
  $('cf-bw').value = f.border ? f.border.w : 0;
  $('cf-radius').value = f.radius;
  $('cf-title').value = f.title || '';
  $('cf-subtitle').value = f.subtitle || '';
}

function applyPreset(key) {
  const p = PRESETS[key];
  if (!p) return;
  fillEditor({ bg: p.bg, text: p.text, pattern: p.pattern, pcHex: p.pcHex, font: p.font, orn: p.orn, deco: splitEmoji(p.deco), border: { c: p.border, w: p.bw }, radius: p.radius, title: p.title, subtitle: p.subtitle });
  readEditor();
  buildChips();
}

['cf-title', 'cf-subtitle', 'cf-bg1', 'cf-bg2', 'cf-text', 'cf-pattern', 'cf-pc', 'cf-font', 'cf-orn', 'cf-deco', 'cf-border', 'cf-bw', 'cf-radius']
  .forEach((id) => $(id).addEventListener('input', () => { readEditor(); if (id.startsWith('cf-bg') || id === 'cf-text' || id === 'cf-orn' || id === 'cf-deco') buildChips(); }));
$('cf-preset').onchange = () => applyPreset($('cf-preset').value);
$('caption').addEventListener('input', () => { if (st.frame === 'custom') { $('cf-title').value = $('caption').value; FRAMES.custom.title = $('caption').value; } });

// ----- simpan / muat "Frame Saya" (tersimpan di browser) -----
const STORE_KEY = 'cekrek_frames_v1';
function loadSaved() {
  try {
    const list = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    list.forEach((f) => { FRAMES[f.id] = { ...f, group: 'Frame Saya', saved: true }; });
  } catch (_) {}
}
function persistSaved() {
  try {
    const list = Object.entries(FRAMES).filter(([, f]) => f.saved).map(([id, f]) => ({ ...f, id }));
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  } catch (_) { alert('Frame tidak bisa disimpan permanen di browser ini, tapi tetap bisa dipakai sampai halaman ditutup.'); }
}
$('cf-save').onclick = () => {
  readEditor();
  const name = (prompt('Nama frame ini?', FRAMES.custom.title || 'Frame Saya') || '').trim();
  if (!name) return;
  const id = 'my_' + Date.now();
  const copy = JSON.parse(JSON.stringify(FRAMES.custom));
  delete copy.isCustom;
  FRAMES[id] = { ...copy, name: name.slice(0, 24), group: 'Frame Saya', saved: true };
  persistSaved();
  st.frame = id;
  buildChips(); applyLiveFilter();
};
function deleteSaved(id) {
  if (!confirm(`Hapus frame "${FRAMES[id].name}"?`)) return;
  delete FRAMES[id];
  if (st.frame === id) st.frame = 'custom';
  persistSaved();
  buildChips(); applyLiveFilter();
}

/* =========================================================
   TAMPILAN HP
   ========================================================= */
const mobileMQ = window.matchMedia('(max-width: 820px)');
document.querySelectorAll('#mtabs button').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('#mtabs button').forEach((b) => b.classList.toggle('on', b === btn));
    document.querySelectorAll('.msec').forEach((sec) => sec.classList.toggle('on', sec.id === btn.dataset.sec));
  };
});
// di HP: preview frame tampil kecil di pojok kamera; setelah selesai, pindah ke kartu hasil
function placePreview() {
  const toPip = mobileMQ.matches && st.phase !== 'done';
  const target = toPip ? $('pip') : document.querySelector('.preview-box');
  if (preview.parentElement !== target) target.appendChild(preview);
  $('preview-card').style.display = mobileMQ.matches && st.phase !== 'done' ? 'none' : '';
}
mobileMQ.addEventListener ? mobileMQ.addEventListener('change', placePreview) : mobileMQ.addListener(placePreview);

// simpan file: di HP pakai menu Bagikan/Simpan (bisa langsung ke Galeri), di laptop download biasa
async function saveFile(url, name) {
  try {
    if (mobileMQ.matches && navigator.canShare) {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
    }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  download(url, name);
}

/* =========================================================
   SESI FOTO
   ========================================================= */
async function runSession() {
  if (st.busy || !video.videoWidth) return;
  st.busy = true;
  st.shots = []; st.bursts = [];
  st.seed = Math.floor(Math.random() * 100000) + 1;
  st.phase = 'shooting';
  if (window.Deco) Deco.reset();
  ['btn-png', 'btn-gif-slide', 'btn-gif-live', 'btn-print', 'btn-retake', 'btn-decorate'].forEach((id) => ($(id).disabled = true));
  placePreview();
  setLocked(true);
  $('btn-start').textContent = '⏳ Sedang memotret…';
  const rects = slotRects(LAYOUTS[st.layout]);
  const todo = cameraSlots();
  const total = todo.length;
  const secs = Number($('timer').value);
  const pause = Number($('pause').value);
  $('shotinfo').style.display = total ? 'block' : 'none';

  for (let n = 0; n < total; n++) {
    const i = todo[n];
    st.current = i;
    $('shotinfo').textContent = `Foto ${n + 1}/${total}`;
    $('status').textContent = `📸 Foto ${n + 1} dari ${total} — siap-siap gaya!`;
    for (let s = secs; s > 0; s--) {
      $('countdown').innerHTML = `<span>${s}</span>`;
      beep(s === 1 ? 1100 : 780, 0.09);
      await wait(1000);
    }
    $('countdown').innerHTML = '';
    const flash = $('flash');
    flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
    shutter();
    const aspect = rects[i].w / rects[i].h;
    st.shots[i] = captureRaw(aspect, 1400);
    // ambil 8 frame kecil untuk GIF Live
    const burst = [];
    for (let b = 0; b < BURST_FRAMES; b++) {
      burst.push(captureRaw(aspect, 420));
      await wait(90);
    }
    st.bursts[i] = burst;
    if (n < total - 1) {
      $('status').textContent = `✅ Foto ${n + 1} masuk! Ganti gaya…`;
      await wait(Math.max(300, pause - BURST_FRAMES * 90));
    }
  }
  $('shotinfo').style.display = 'none';
  st.phase = 'done';
  st.busy = false;
  setLocked(false);
  placePreview();
  $('btn-start').textContent = '📸 Foto Lagi';
  if (mobileMQ.matches) setTimeout(() => $('preview-card').scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
  $('status').textContent = '🎉 Jadi! Hias dulu dengan ✨ Dekorasi, atau langsung download.';
  ['btn-png', 'btn-gif-slide', 'btn-gif-live', 'btn-print', 'btn-retake', 'btn-decorate'].forEach((id) => ($(id).disabled = false));
  beep(660, 0.1); setTimeout(() => beep(990, 0.18), 110);
}

function resetSession() {
  st.shots = []; st.bursts = []; st.phase = 'idle';
  if (window.Deco) Deco.reset();
  $('btn-start').textContent = '📸 Mulai Foto';
  placePreview();
  if (mobileMQ.matches) window.scrollTo({ top: 0, behavior: 'smooth' });
  ['btn-png', 'btn-gif-slide', 'btn-gif-live', 'btn-print', 'btn-retake', 'btn-decorate'].forEach((id) => ($(id).disabled = true));
  $('status').textContent = 'Siap! Atur dulu, lalu tekan Mulai Foto.';
}

function setLocked(lock) {
  $('btn-start').disabled = lock;
  document.querySelectorAll('#layouts .chip').forEach((b) => (b.disabled = lock));
}

/* =========================================================
   GIF ENCODER (tanpa library, jalan offline)
   ========================================================= */
class ByteWriter {
  constructor() { this.buf = new Uint8Array(1 << 20); this.len = 0; }
  ensure(n) { if (this.len + n > this.buf.length) { const b = new Uint8Array(Math.max(this.buf.length * 2, this.len + n)); b.set(this.buf); this.buf = b; } }
  byte(v) { this.ensure(1); this.buf[this.len++] = v & 255; }
  word(v) { this.byte(v); this.byte(v >> 8); }
  bytes(arr) { this.ensure(arr.length); this.buf.set(arr, this.len); this.len += arr.length; }
  str(s) { for (let i = 0; i < s.length; i++) this.byte(s.charCodeAt(i)); }
  result() { return this.buf.subarray(0, this.len); }
}

// Palet 256 warna dengan median cut dari histogram 15-bit
// (bobot pop^0.3 → warna kecil seperti stiker tetap dapat tempat di palet)
function buildPalette(hist) {
  const colors = [];
  for (let k = 0; k < 32768; k++) if (hist[k]) colors.push({ r: (k >> 10) & 31, g: (k >> 5) & 31, b: k & 31, c: Math.sqrt(hist[k]) }); // akar → warna dominan tidak menelan warna kecil
  const boxes = [colors];
  const range = (box, ch) => { let lo = 31, hi = 0; for (const c of box) { if (c[ch] < lo) lo = c[ch]; if (c[ch] > hi) hi = c[ch]; } return hi - lo; };
  while (boxes.length < 256) {
    let best = -1, bestScore = 0, bestCh = 'r';
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      let pop = 0; for (const c of box) pop += c.c;
      for (const ch of ['r', 'g', 'b']) { const s = range(box, ch) * Math.pow(pop, 0.3); if (s > bestScore) { bestScore = s; best = i; bestCh = ch; } }
    });
    if (best < 0) break;
    const box = boxes[best].sort((a, b) => a[bestCh] - b[bestCh]);
    let total = 0; for (const c of box) total += c.c;
    let acc = 0, cut = 1;
    for (let i = 0; i < box.length - 1; i++) { acc += box[i].c; if (acc >= total / 2) { cut = i + 1; break; } }
    boxes.splice(best, 1, box.slice(0, cut), box.slice(cut));
  }
  return boxes.map((box) => {
    let r = 0, g = 0, b = 0, n = 0;
    for (const c of box) { r += c.r * c.c; g += c.g * c.c; b += c.b * c.c; n += c.c; }
    return [Math.round((r / n) * 8.2), Math.round((g / n) * 8.2), Math.round((b / n) * 8.2)].map((v) => Math.min(255, v));
  });
}

function lzw(indices, out) {
  const minCode = 8, clear = 256, eoi = 257;
  let codeSize = 9, next = 258;
  let dict = new Map();
  const block = new ByteWriter();
  let cur = 0, shift = 0;
  const emit = (code) => {
    cur |= code << shift; shift += codeSize;
    while (shift >= 8) { block.byte(cur & 255); cur >>>= 8; shift -= 8; }
  };
  out.byte(minCode);
  emit(clear);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = (prefix << 8) | k;
    const found = dict.get(key);
    if (found !== undefined) { prefix = found; continue; }
    emit(prefix);
    if (next === 4096) {
      emit(clear); dict = new Map(); codeSize = 9; next = 258;
    } else {
      if (next >= (1 << codeSize)) codeSize++;
      dict.set(key, next++);
    }
    prefix = k;
  }
  emit(prefix);
  emit(eoi);
  if (shift > 0) block.byte(cur & 255);
  const data = block.result();
  for (let i = 0; i < data.length; i += 255) {
    const n = Math.min(255, data.length - i);
    out.byte(n); out.bytes(data.subarray(i, i + n));
  }
  out.byte(0);
}

async function encodeGif(frames, w, h, delays, onProgress) {
  // 1. histogram semua frame
  const hist = new Uint32Array(32768);
  for (const d of frames) for (let i = 0; i < d.length; i += 8) hist[((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3)]++;
  const palette = buildPalette(hist);
  while (palette.length < 256) palette.push([0, 0, 0]);
  const map = new Int16Array(32768).fill(-1);
  const nearest = (key) => {
    const r = ((key >> 10) & 31) * 8 + 4, g = ((key >> 5) & 31) * 8 + 4, b = (key & 31) * 8 + 4;
    let best = 0, bd = 1e9;
    for (let i = 0; i < 256; i++) {
      const p = palette[i], dr = p[0] - r, dg = p[1] - g, db = p[2] - b;
      const d = dr * dr * 2 + dg * dg * 4 + db * db * 3;
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  };
  // 2. tulis file GIF
  const out = new ByteWriter();
  out.str('GIF89a'); out.word(w); out.word(h);
  out.byte(0xf7); out.byte(0); out.byte(0);
  for (const p of palette) { out.byte(p[0]); out.byte(p[1]); out.byte(p[2]); }
  out.bytes([0x21, 0xff, 0x0b]); out.str('NETSCAPE2.0'); out.bytes([3, 1, 0, 0, 0]); // looping
  const idx = new Uint8Array(w * h);
  for (let f = 0; f < frames.length; f++) {
    const d = frames[f];
    for (let i = 0, p = 0; p < idx.length; i += 4, p++) {
      const key = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3);
      let m = map[key];
      if (m < 0) m = map[key] = nearest(key);
      idx[p] = m;
    }
    out.bytes([0x21, 0xf9, 4, 0x04]); out.word(delays[f]); out.bytes([0, 0]);
    out.byte(0x2c); out.word(0); out.word(0); out.word(w); out.word(h); out.byte(0);
    lzw(idx, out);
    onProgress((f + 1) / frames.length);
    await nextFrame();
  }
  out.byte(0x3b);
  return new Blob([out.result()], { type: 'image/gif' });
}

/* =========================================================
   MEMBUAT GIF
   ========================================================= */
async function makeGif(kind) {
  if (st.phase !== 'done') return;
  const btns = ['btn-gif-slide', 'btn-gif-live', 'btn-png'];
  btns.forEach((id) => ($(id).disabled = true));
  const bar = $('progress');
  bar.style.display = 'block';
  bar.firstElementChild.style.width = '0%';
  $('status').textContent = '⏳ Membuat GIF… tunggu sebentar';
  await nextFrame();
  try {
    try { await document.fonts.ready; } catch (_) {}
    const c = document.createElement('canvas');
    const frames = [], delays = [];
    let w, h;
    if (kind === 'slide') {
      // tiap foto tampil bergantian dalam frame tunggal
      const all = slotRects(LAYOUTS[st.layout]).map((_, i) => finalSrc(i)).filter(Boolean);
      all.forEach((shot) => {
        compose(c, SLIDE_LAYOUT, 1, () => shot);
        frames.push(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.slice());
        delays.push(70);
      });
      w = c.width; h = c.height;
    } else {
      // semua slot bergerak (boomerang dari foto beruntun)
      const L = LAYOUTS[st.layout];
      const scale = Math.min(1, 900 / Math.max(L.w, L.h));
      const seq = [];
      for (let i = 0; i < BURST_FRAMES; i++) seq.push(i);
      for (let i = BURST_FRAMES - 2; i > 0; i--) seq.push(i);
      for (const j of seq) {
        compose(c, L, scale, (i) => (st.bursts[i] ? st.bursts[i][j] : st.shots[i]));
        frames.push(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.slice());
        delays.push(9);
      }
      w = c.width; h = c.height;
    }
    const blob = await encodeGif(frames, w, h, delays, (p) => (bar.firstElementChild.style.width = Math.round(p * 100) + '%'));
    const url = URL.createObjectURL(blob);
    await saveFile(url, fileName(kind === 'slide' ? 'slideshow' : 'live', 'gif'));
    addToGallery(url, fileName(kind === 'slide' ? 'slideshow' : 'live', 'gif'));
    $('status').textContent = `✅ GIF tersimpan (${(blob.size / 1024 / 1024).toFixed(1)} MB)`;
  } catch (e) {
    console.error(e);
    $('status').textContent = '❌ Gagal membuat GIF. Coba layout dengan foto lebih sedikit.';
  }
  bar.style.display = 'none';
  btns.forEach((id) => ($(id).disabled = false));
}

/* =========================================================
   DOWNLOAD, PRINT, GALERI
   ========================================================= */
function fileName(tag, ext) {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  return `photobox_${tag}_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.${ext}`;
}
function download(url, name) { const a = document.createElement('a'); a.href = url; a.download = name; a.click(); }
function addToGallery(url, name) {
  const img = document.createElement('img');
  img.src = url; img.title = 'Klik untuk download lagi';
  img.onclick = () => download(url, name);
  $('gallery').prepend(img);
}
async function finalPng() {
  try { await document.fonts.ready; } catch (_) {}
  return compose(document.createElement('canvas'), LAYOUTS[st.layout], 1, finalSrc).toDataURL('image/png');
}

$('btn-png').onclick = async () => {
  const url = await finalPng();
  const name = fileName('foto', 'png');
  addToGallery(url, name); await saveFile(url, name);
};
$('btn-gif-slide').onclick = () => makeGif('slide');
$('btn-gif-live').onclick = () => makeGif('live');
$('btn-print').onclick = async () => {
  $('print-img').src = await finalPng();
  setTimeout(() => window.print(), 200);
};
$('btn-retake').onclick = resetSession;
$('btn-start').onclick = runSession;

/* =========================================================
   PILIHAN LAYOUT / FILTER / FRAME
   ========================================================= */
function buildChips() {
  const mk = (boxId, data, key, render) => {
    const box = $(boxId);
    box.innerHTML = '';
    let lastGroup = null;
    Object.entries(data).forEach(([id, item]) => {
      if (item.group && item.group !== lastGroup) {
        lastGroup = item.group;
        const h = document.createElement('div');
        h.className = 'group-title';
        h.textContent = item.group;
        box.appendChild(h);
      }
      const b = document.createElement('button');
      b.className = 'chip' + (st[key] === id ? ' on' : '');
      b.type = 'button';
      b.disabled = key === 'layout' && st.busy;
      render(b, item);
      b.onclick = () => {
        if (key === 'layout' && st.phase === 'done' && id !== st.layout) {
          if (!confirm('Ganti layout = foto ulang dari awal. Lanjut?')) return;
          resetSession();
        }
        st[key] = id;
        if (key === 'frame' && item.title !== undefined) $('caption').value = item.title;
        if (key === 'frame' && item.isCustom) fillEditor(item);
        buildChips();
        applyLiveFilter();
      };
      if (item.saved) {
        const del = document.createElement('span');
        del.className = 'del'; del.textContent = '×'; del.title = 'Hapus frame';
        del.onclick = (e) => { e.stopPropagation(); deleteSaved(id); };
        b.appendChild(del);
      }
      box.appendChild(b);
    });
  };
  mk('layouts', LAYOUTS, 'layout', (b, l) => {
    const n = l.cols * l.rows;
    const mini = `<span class="mini" style="grid-template-columns:repeat(${l.cols},1fr);grid-template-rows:repeat(${l.rows},1fr) 6px">${'<i></i>'.repeat(n)}</span>`;
    b.innerHTML = `${mini}${l.name}<small>${n} foto</small>`;
  });
  mk('frames', FRAMES, 'frame', (b, f) => {
    const bg = Array.isArray(f.bg) ? `linear-gradient(135deg,${f.bg.join(',')})` : f.bg;
    const mark = f.isCustom ? '✏️' : f.orn === 'sparkle' ? '✦' : f.orn === 'bokeh' ? '●' : f.orn === 'emoji' && f.deco.length ? f.deco[0] : f.font === 'serif' ? '<i style="font-family:Cormorant Garamond,serif;font-size:15px">Aa</i>' : 'AA';
    b.innerHTML = `<span class="sw" style="background:${bg};color:${f.text}">${mark}</span>${f.name}`;
  });
  mk('filters', FILTERS, 'filter', (b, f) => { b.innerHTML = `<span class="sw" style="background:${f.sw}"></span>${f.name}`; });
  $('custom-editor').hidden = st.frame !== 'custom';
}

$('mirror').onchange = applyLiveFilter;
document.addEventListener('keydown', (e) => {
  if (!$('deco').hidden) return; // editor dekorasi sedang terbuka
  if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && st.phase !== 'shooting') {
    e.preventDefault();
    if (st.phase === 'done') resetSession();
    runSession();
  }
});
window.addEventListener('resize', updateGuide);
video.addEventListener('loadedmetadata', updateGuide);

loadSaved();
fillEditor(FRAMES.custom);
placePreview();
buildChips();
applyLiveFilter();
requestAnimationFrame(previewLoop);
startCamera();
