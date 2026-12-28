/* Câmara de nuvem em canvas 2D: partículas deixam gotículas que descem e se dissolvem.
   Múon: longo, fino, quase reto. Alfa: curto e grosso. Elétron: fino e enrolado. */
const rnd = (a, b) => a + Math.random() * (b - a);
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Chamber {
  constructor(cv, o = {}) {
    this.cv = cv; this.g = cv.getContext('2d');
    this.o = Object.assign({ rate: 1.4, field: .15, temp: -45, uv: true, tint: '255,255,255', size: 1, glow: 0, life: 5 }, o);
    this.tracks = []; this.t = 0; this.next = 0; this.vis = false; this.last = 0;
    this.seeded = false; this.fit = this.fit.bind(this); this.loop = this.loop.bind(this);
    this.ro = new ResizeObserver(this.fit); this.ro.observe(cv); this.fit();
    this.io = new IntersectionObserver(e => {
      const v = e[0].isIntersecting; if (v && !this.vis) { this.vis = true; this.last = performance.now(); requestAnimationFrame(this.loop); } else this.vis = v;
    }); this.io.observe(cv);
    if (reduced) { for (let i = 0; i < 6; i++) this.emit(); this.tracks.forEach(k => { k.head = k.p.length; k.age = .3; }); this.draw(); }
  }
  fit() {
    const r = this.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.6);
    if (!r.width) return;
    this.w = r.width; this.h = r.height; this.cv.width = r.width * d; this.cv.height = r.height * d; this.g.setTransform(d, 0, 0, d, 0, 0); if (!this.seeded && !reduced && this.o.rate) { this.seeded = true; for (let i = 0; i < 5; i++) { const k = this.emit(i < 3 ? 'muon' : 'electron'); if (k) { k.head = k.p.length; k.age = i * .4; } } }
    if (reduced) this.draw();
  }
  /* quanto vapor supersaturado existe: abaixo de uns -25 °C os rastros aparecem */
  get sat() { return Math.max(0, Math.min(1, (-this.o.temp - 20) / 14)); }
  emit(kind, x, y, a) {
    kind = kind || (Math.random() < .42 ? 'muon' : Math.random() < .5 ? 'electron' : 'alpha');
    const W = this.w || 800, H = this.h || 500, p = [], step = 3;
    let n, curl, wob, thick;
    if (kind === 'muon') { n = Math.max(W, H) * 1.3 / step; curl = this.o.field * .0016 * (Math.random() < .5 ? -1 : 1); wob = .002; thick = 1.2; }
    else if (kind === 'alpha') { n = rnd(22, 38); curl = this.o.field * .001; wob = .006; thick = 3.6; }
    else { n = rnd(90, 190); curl = (this.o.field * .16 + .004) * (Math.random() < .5 ? -1 : 1); wob = .13; thick = 1; }
    if (x == null) {
      if (kind === 'muon') { a = rnd(.25, 1.35) + (Math.random() < .5 ? Math.PI / 2 - .2 : 0); x = rnd(0, W); y = rnd(0, H); x -= Math.cos(a) * W; y -= Math.sin(a) * W; n = W * 2.2 / step; }
      else { x = rnd(W * .08, W * .92); y = rnd(H * .1, H * .85); a = rnd(0, 6.28); }
    }
    for (let i = 0; i < n; i++) {
      a += curl * (kind === 'electron' ? 1 + i / n * 2.4 : 1) + rnd(-wob, wob); x += Math.cos(a) * step; y += Math.sin(a) * step;
      if (x < -40 || y < -40 || x > W + 40 || y > H + 40) { if (p.length) break; continue; }
      p.push(x + rnd(-thick, thick), y + rnd(-thick, thick), rnd(-5, 5), rnd(2, 9), rnd(.7, 1.9) * this.o.size * (kind === 'alpha' ? 1.5 : 1));
    }
    if (p.length < 30) return null;
    const k = { kind, p, head: 0, age: 0, life: rnd(.8, 1.2) * this.o.life, hit: false };
    this.tracks.push(k); if (this.tracks.length > 44) this.tracks.shift();
    return k;
  }
  /* rastro que segue o cursor */
  point(x, y) {
    const l = this.ptr && this.t - this.ptr.t < .12 ? this.ptr : null; this.ptr = { x, y, t: this.t };
    if (!l) return;
    const d = Math.hypot(x - l.x, y - l.y), n = Math.min(60, d / 3 | 0), p = [];
    for (let i = 0; i < n; i++) p.push(l.x + (x - l.x) * i / n + rnd(-1.6, 1.6), l.y + (y - l.y) * i / n + rnd(-1.6, 1.6), rnd(-6, 6), rnd(3, 11), rnd(.8, 2.2));
    if (p.length) { this.tracks.push({ kind: 'you', p, head: p.length, age: 0, life: 2.6 }); if (this.tracks.length > 90) this.tracks.shift(); }
  }
  pick(x, y, r = 24) {
    let best = null, bd = r; if (!this.o.uv || !this.sat) return null; /* o que não se vê não se captura */
    for (const k of this.tracks) if (!k.hit && k.kind !== 'you') for (let i = 0; i < k.head * 1 && i < k.p.length; i += 5) {
      const d = Math.hypot(k.p[i] + k.p[i + 2] * k.age - x, k.p[i + 1] + k.p[i + 3] * k.age - y); if (d < bd) { bd = d; best = k; }
    }
    return best;
  }
  draw() {
    const g = this.g, s = this.sat; g.clearRect(0, 0, this.w, this.h);
    if (!this.o.uv) return;
    for (const k of this.tracks) {
      const f = Math.min(1, k.age / k.life), al = (1 - f) * (1 - f) * s; if (al < .01) continue;
      g.fillStyle = `rgba(${k.hit ? '255,96,64' : this.o.tint},${al.toFixed(3)})`;
      const skip = s < .5 ? 10 : 5;
      for (let i = 0; i < k.head && i < k.p.length; i += skip) { const z = k.p[i + 4] * (1 + f * 1.5); g.fillRect(k.p[i] + k.p[i + 2] * k.age, k.p[i + 1] + k.p[i + 3] * k.age, z, z); }
    }
  }
  loop(now) {
    if (!this.vis || reduced) return;
    const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    if (this.o.rate && this.t > this.next) { this.emit(); this.next = this.t + rnd(.4, 1.6) / this.o.rate; }
    for (const k of this.tracks) { if (k.head < k.p.length) k.head = Math.min(k.p.length, k.head + 5 * Math.ceil((k.kind === 'muon' ? 1500 : 380) * dt)); else k.age += dt; }
    this.tracks = this.tracks.filter(k => k.age < k.life);
    this.draw(); requestAnimationFrame(this.loop);
  }
}
