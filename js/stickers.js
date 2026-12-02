/* =========================================================
   CEKREK — STIKER
   - Koleksi stiker bawaan (emoji, bentuk vektor, tulisan)
   - "Stiker Saya": gambar upload pengguna, disimpan di browser (IndexedDB)
   ========================================================= */

const STICKER_CATS = [
  { id: 'cute',    name: 'Cute',    emoji: ['🎀', '🧸', '🐰', '🐱', '🐻', '🐶', '🐥', '🦄', '🐹', '🫧', '🍼', '🐣'] },
  { id: 'love',    name: 'Love',    emoji: ['💗', '💖', '💌', '💋', '💘', '💕', '💞', '❤️', '🩷', '💝', '🫶', '😍'] },
  { id: 'sparkle', name: 'Sparkle', emoji: ['✨', '⭐', '🌟', '🌙', '💫', '☁️', '🌈', '⚡', '🔮', '🪩', '❄️', '☀️'] },
  { id: 'nature',  name: 'Nature',  emoji: ['🌷', '🌻', '🍀', '🌸', '🌼', '🌹', '🦋', '🌿', '🍄', '🌊', '🐚', '🍁'] },
  { id: 'funny',   name: 'Funny',   emoji: ['👀', '🤡', '👻', '😎', '🤪', '😜', '🥸', '🙈', '😂', '🤭', '😤', '🫠'] },
  { id: 'food',    name: 'Food',    emoji: ['🍓', '🍒', '🍰', '🍦', '🧁', '🍩', '🧋', '🍕', '🍜', '🍪', '🍑', '🍉'] },
  { id: 'party',   name: 'Party',   emoji: ['🎂', '🎉', '🎈', '🎁', '🥳', '🎊', '🥂', '🎆', '👑', '🏆', '🎵', '📸'] },
  {
    id: 'shape', name: 'Bentuk',
    shapes: [
      { shape: 'heart', color: '#ff7eb6' }, { shape: 'heart', color: '#ff4d6d' }, { shape: 'heart', color: '#ffffff' },
      { shape: 'sparkle', color: '#ffffff' }, { shape: 'sparkle', color: '#ffd23f' }, { shape: 'sparkle', color: '#ff9ccf' },
      { shape: 'star', color: '#ffd23f' }, { shape: 'star', color: '#b9a4ff' }, { shape: 'bubble', color: '#bfe6ff' },
      { shape: 'cloud', color: '#ffffff' }, { shape: 'bow', color: '#ff8fb8' }, { shape: 'bow', color: '#9ec5ff' },
    ],
  },
  {
    id: 'words', name: 'Tulisan',
    words: [
      { text: 'xoxo', font: 'gaegu', color: '#ff5fa2' }, { text: 'besties', font: 'script', color: '#7b61ff' },
      { text: 'love you', font: 'gaegu', color: '#ff4d6d' }, { text: 'memories', font: 'serif', color: '#2b2b2b' },
      { text: 'so cute!', font: 'round', color: '#ff8a3d' }, { text: 'hehe', font: 'gaegu', color: '#3a86ff' },
      { text: 'best day ever', font: 'script', color: '#ff5fa2' }, { text: 'with love ♡', font: 'serif', color: '#c9707f' },
      { text: 'OMG', font: 'round', color: '#7b61ff' }, { text: 'yay!', font: 'round', color: '#3ddc97' },
      { text: 'happy', font: 'gaegu', color: '#ffb703' }, { text: 'us ♡', font: 'script', color: '#e0457b' },
    ],
  },
];

// ---------- Bentuk vektor (digambar di titik 0,0 dengan ukuran s) ----------
function drawShape(ctx, shape, color, s) {
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = s * 0.03;
  const h = s / 2;
  ctx.beginPath();
  if (shape === 'heart') {
    ctx.moveTo(0, h * 0.75);
    ctx.bezierCurveTo(-h * 1.25, -h * 0.1, -h * 0.6, -h * 1.05, 0, -h * 0.4);
    ctx.bezierCurveTo(h * 0.6, -h * 1.05, h * 1.25, -h * 0.1, 0, h * 0.75);
  } else if (shape === 'sparkle') {
    ctx.moveTo(0, -h);
    ctx.quadraticCurveTo(h * 0.12, -h * 0.12, h, 0);
    ctx.quadraticCurveTo(h * 0.12, h * 0.12, 0, h);
    ctx.quadraticCurveTo(-h * 0.12, h * 0.12, -h, 0);
    ctx.quadraticCurveTo(-h * 0.12, -h * 0.12, 0, -h);
  } else if (shape === 'star') {
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? h * 0.45 : h;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
  } else if (shape === 'bubble') {
    ctx.arc(0, 0, h * 0.9, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.ellipse(-h * 0.35, -h * 0.35, h * 0.22, h * 0.13, -0.7, 0, Math.PI * 2);
    ctx.fill();
    return;
  } else if (shape === 'cloud') {
    ctx.arc(-h * 0.45, h * 0.1, h * 0.38, 0, Math.PI * 2);
    ctx.arc(0, -h * 0.15, h * 0.5, 0, Math.PI * 2);
    ctx.arc(h * 0.5, h * 0.1, h * 0.36, 0, Math.PI * 2);
    ctx.rect(-h * 0.45, h * 0.1, h * 0.95, h * 0.38);
  } else if (shape === 'bow') {
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-h * 0.5, -h * 0.75, -h * 1.05, -h * 0.35, -h * 0.95, h * 0.05);
    ctx.bezierCurveTo(-h * 0.9, h * 0.5, -h * 0.4, h * 0.45, 0, 0);
    ctx.bezierCurveTo(h * 0.4, h * 0.45, h * 0.9, h * 0.5, h * 0.95, h * 0.05);
    ctx.bezierCurveTo(h * 1.05, -h * 0.35, h * 0.5, -h * 0.75, 0, 0);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-h * 0.1, h * 0.05); ctx.lineTo(-h * 0.45, h * 0.9); ctx.lineTo(-h * 0.2, h * 0.8);
    ctx.lineTo(0, h * 0.1); ctx.lineTo(h * 0.2, h * 0.8); ctx.lineTo(h * 0.45, h * 0.9); ctx.lineTo(h * 0.1, h * 0.05);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, h * 0.18, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();
}

// ---------- Stiker Saya (IndexedDB, dengan cadangan di memori) ----------
const MyStickers = (() => {
  const DB = 'cekrek-photobooth', STORE = 'stickers';
  let memory = []; // dipakai jika IndexedDB tidak tersedia
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' });
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
    return dbPromise;
  }

  async function tx(mode, fn) {
    const db = await open();
    if (!db) return null;
    return new Promise((resolve) => {
      const t = db.transaction(STORE, mode);
      const result = fn(t.objectStore(STORE));
      t.oncomplete = () => resolve(result && result.result !== undefined ? result.result : true);
      t.onerror = () => resolve(null);
    });
  }

  // kecilkan gambar (maks 600px) dan simpan sebagai PNG agar transparansi tetap ada
  function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * k));
        c.height = Math.max(1, Math.round(img.height * k));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL('image/png'));
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  return {
    async list() {
      const rows = await tx('readonly', (s) => s.getAll());
      return Array.isArray(rows) ? rows.sort((a, b) => a.id - b.id) : memory;
    },
    async add(file) {
      const row = { id: Date.now(), src: await fileToDataURL(file) };
      const ok = await tx('readwrite', (s) => s.put(row));
      if (!ok) memory.push(row);
      return row;
    },
    async remove(id) {
      const ok = await tx('readwrite', (s) => s.delete(id));
      if (!ok) memory = memory.filter((r) => r.id !== id);
    },
  };
})();
