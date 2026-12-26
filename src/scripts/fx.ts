// Interaction engine: tap sparks, magnetic buttons, tilt cards, the hero particle field,
// scroll-driven scenes, the ecosystem orbit and list filters.
// initFx() runs on first load and after every in-site navigation; it cleans up after itself.

let cleanups: Array<() => void> = [];
const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, type: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
  el.addEventListener(type, fn as EventListener, opts);
  cleanups.push(() => el.removeEventListener(type, fn as EventListener, opts));
};
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const A = [240, 115, 140], B = [143, 155, 255]; // brand gradient on dark
const mix = (t: number, alpha = 1) => `rgba(${A.map((a, i) => Math.round(a + (B[i] - a) * t)).join(',')},${alpha})`;

export function initFx() {
  cleanups.forEach((f) => f());
  cleanups = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  filters();
  orbit(reduce);
  if (reduce) { document.querySelectorAll('.wd2').forEach((w) => w.classList.add('lit')); return; }
  sparks();
  if (fine) { magnetic(); tilt(); }
  heroField();
  scenes();
}

/* ---------- Tap anywhere: a burst of sparks ---------- */
function sparks() {
  const c = document.createElement('canvas');
  c.className = 'fx-sparks';
  c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  cleanups.push(() => c.remove());
  const ctx = c.getContext('2d')!;
  let parts: { x: number; y: number; vx: number; vy: number; life: number; t: number; r: number }[] = [];
  let rings: { x: number; y: number; life: number }[] = [];
  let raf = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); c.width = innerWidth * d; c.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size();
  on(window, 'resize', size);
  const frame = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life > 0);
    rings = rings.filter((r) => r.life > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.vx *= 0.97; p.life -= 0.022;
      ctx.fillStyle = mix(p.t, clamp(p.life));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * clamp(p.life), 0, 7); ctx.fill();
    }
    for (const r of rings) {
      r.life -= 0.035;
      ctx.strokeStyle = mix(0.5, clamp(r.life) * 0.5); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, (1 - r.life) * 46 + 4, 0, 7); ctx.stroke();
    }
    raf = parts.length || rings.length ? requestAnimationFrame(frame) : 0;
  };
  on(document, 'pointerdown', (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('input, textarea, select, iframe')) return;
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 4.5;
      parts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, life: 1, t: Math.random(), r: 1.5 + Math.random() * 2.5 });
    }
    rings.push({ x: e.clientX, y: e.clientY, life: 1 });
    if (!raf) raf = requestAnimationFrame(frame);
  });
  cleanups.push(() => cancelAnimationFrame(raf));
}

/* ---------- Buttons lean toward the pointer ---------- */
function magnetic() {
  document.querySelectorAll<HTMLElement>('.btn').forEach((b) => {
    on(b, 'pointermove', (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    on(b, 'pointerleave', () => (b.style.transform = ''));
  });
}

/* ---------- Cards tilt in 3D ---------- */
function tilt() {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((c) => {
    on(c, 'pointermove', (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
    });
    on(c, 'pointerleave', () => (c.style.transform = ''));
  });
}

/* ---------- Hero: a field of ideas that connect, follow the pointer and scatter on tap ---------- */
function heroField() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const c = hero?.querySelector<HTMLCanvasElement>('canvas');
  if (!hero || !c) return;
  const ctx = c.getContext('2d')!;
  let w = 0, h = 0, raf = 0, visible = true;
  type P = { x: number; y: number; vx: number; vy: number; r: number };
  let ps: P[] = [];
  const ptr = { x: -999, y: -999, on: false };
  let waves: { x: number; y: number; r: number }[] = [];

  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(clamp((w * h) / 13000, 36, 120));
    ps = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, r: 1 + Math.random() * 1.8 }));
  };
  size();
  on(window, 'resize', size);
  on(hero, 'pointermove', (e: PointerEvent) => { const r = c.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; });
  on(hero, 'pointerleave', () => (ptr.on = false));
  on(hero, 'pointerdown', (e: PointerEvent) => {
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    waves.push({ x, y, r: 0 });
    for (const p of ps) {
      const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
      if (d < 320) { const f = (1 - d / 320) * 9; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
    }
  });

  const LINK = 132;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      if (ptr.on) {
        const dx = ptr.x - p.x, dy = ptr.y - p.y, d = Math.hypot(dx, dy);
        if (d < 220 && d > 1) { p.vx += (dx / d) * 0.018; p.vy += (dy / d) * 0.018; }
      }
      const sp = Math.hypot(p.vx, p.vy);
      if (sp > 0.6) { p.vx *= 0.96; p.vy *= 0.96; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
      if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i];
      for (let j = i + 1; j < ps.length; j++) {
        const b = ps[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) { ctx.strokeStyle = mix((a.x + b.x) / 2 / w, (1 - d / LINK) * 0.34); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      if (ptr.on) {
        const d = Math.hypot(a.x - ptr.x, a.y - ptr.y);
        if (d < 200) { ctx.strokeStyle = mix(a.x / w, (1 - d / 200) * 0.7); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(ptr.x, ptr.y); ctx.stroke(); }
      }
      ctx.fillStyle = mix(a.x / w, 0.9);
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 7); ctx.fill();
    }
    waves = waves.filter((v) => v.r < 420);
    for (const v of waves) {
      v.r += 9;
      ctx.strokeStyle = mix(v.x / w, (1 - v.r / 420) * 0.6); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(v.x, v.y, v.r, 0, 7); ctx.stroke();
    }
  };
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(hero);
  raf = requestAnimationFrame(frame);
  cleanups.push(() => { cancelAnimationFrame(raf); io.disconnect(); });
}

/* ---------- Scroll scenes ---------- */
function scenes() {
  const list = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
  const marquees = [...document.querySelectorAll<HTMLElement>('.photo-marquee')];
  if (!list.length && !marquees.length) return;

  // Horizontal scenes need a height equal to the distance their track travels.
  const sizeH = () => list.filter((s) => s.dataset.scene === 'h').forEach((s) => {
    const track = s.querySelector<HTMLElement>('.h-track')!;
    s.classList.add('pinned');
    s.style.height = `${innerHeight + Math.max(0, track.scrollWidth - innerWidth)}px`;
  });
  sizeH();

  let last = scrollY, ticking = false, calm = 0;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    for (const s of list) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      switch (s.dataset.scene) {
        case 'hero': s.style.setProperty('--p', String(clamp(-r.top / r.height))); break;
        case 'pin': s.style.setProperty('--p', String(clamp(-r.top / (r.height - vh) / 0.7))); break;
        case 'words': {
          const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.2));
          const ws = s.querySelectorAll('.wd2');
          ws.forEach((el, i) => el.classList.toggle('lit', i / ws.length < p));
          break;
        }
        case 'h': {
          const track = s.querySelector<HTMLElement>('.h-track')!;
          const p = clamp(-r.top / Math.max(1, r.height - vh));
          track.style.transform = `translate3d(${-p * Math.max(0, track.scrollWidth - innerWidth)}px,0,0)`;
          s.style.setProperty('--p', String(p));
          break;
        }
      }
    }
    const v = clamp((scrollY - last) * 0.25, -7, 7);
    last = scrollY;
    marquees.forEach((m) => m.style.setProperty('--skew', `${v}deg`));
    clearTimeout(calm);
    calm = window.setTimeout(() => marquees.forEach((m) => m.style.setProperty('--skew', '0deg')), 140);
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  on(window, 'scroll', req, { passive: true });
  on(window, 'resize', () => { sizeH(); req(); });
  update();
}

/* ---------- Ecosystem orbit: tap a node to read about it ---------- */
function orbit(reduce: boolean) {
  const root = document.querySelector<HTMLElement>('[data-orbit]');
  if (!root) return;
  const nodes = [...root.querySelectorAll<HTMLButtonElement>('[data-node]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
  let i = 0, timer = 0;
  const show = (n: number) => {
    i = n;
    nodes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === n)));
    panels.forEach((p, k) => (p.hidden = k !== n));
  };
  const stop = () => clearInterval(timer);
  nodes.forEach((b, k) => on(b, 'click', () => { stop(); show(k); }));
  show(0);
  if (!reduce) timer = window.setInterval(() => show((i + 1) % nodes.length), 3600);
  cleanups.push(stop);
}

/* ---------- List filters (jobs page) ---------- */
function filters() {
  document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((g) => {
    const btns = [...g.querySelectorAll<HTMLButtonElement>('[data-filter]')];
    btns.forEach((b) => on(b, 'click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      document.querySelectorAll<HTMLElement>('[data-kind]').forEach((el) => (el.hidden = b.dataset.filter !== 'all' && el.dataset.kind !== b.dataset.filter));
    }));
  });
}
