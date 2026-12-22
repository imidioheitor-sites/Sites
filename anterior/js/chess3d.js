/* Tabuleiro de xadrez 3D em estilo cartum: three.js, material "toon" em 3 tons + contorno preto (casco invertido).
   API: const b = createBoard3D(host, { onSquare(sq) }); b.update(G.board(), { sel, legal, last, check }) */
import * as THREE from 'three';

const FILES = 'abcdefgh';
const sqPos = sq => ({ x: FILES.indexOf(sq[0]) - 3.5, z: 4.5 - +sq[1] });
const COL = { light: 0xf7e6c4, dark: 0xe9874e, frame: 0x6b3f22, frameTop: 0x8a5532, w: 0xfff3d9, b: 0x2c3150, line: 0x15121a, sel: 0xffd23f, mv: 0x2ec27e, last: 0x62b6ff, check: 0xff3b30 };

function toonGradient() {
  const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
}
const GRAD = toonGradient();
const toon = c => new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD });
const lineMat = new THREE.MeshBasicMaterial({ color: COL.line, side: THREE.BackSide });

/* adiciona contorno: cópia levemente maior, só as faces de trás */
function outlined(geo, mat, k = 1.07) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, mat); g.add(m);
  const o = new THREE.Mesh(geo, lineMat); o.scale.setScalar(k); g.add(o);
  return g;
}
const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);

/* perfis das peças (raio, altura) */
const BASE = [[0, 0], [.36, 0], [.38, .05], [.35, .12], [.26, .2]];
function body(profile, mat) { return outlined(lathe(BASE.concat(profile)), mat); }

function makePiece(type, color) {
  const mat = toon(color === 'w' ? COL.w : COL.b);
  const accent = toon(color === 'w' ? 0xffb24a : 0xff6a3d);
  const root = new THREE.Group(); const add = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); root.add(o); return o; };
  const ball = (r, mt = mat) => outlined(new THREE.SphereGeometry(r, 20, 14), mt, 1.1);
  const box = (w, h, d, mt = mat) => outlined(new THREE.BoxGeometry(w, h, d), mt, 1.1);
  if (type === 'p') {
    add(body([[.15, .3], [.14, .42], [.2, .48]], mat));
    add(ball(.2), 0, .62, 0);
  } else if (type === 'r') {
    add(body([[.24, .3], [.26, .62], [.34, .64], [.34, .8]], mat));
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; add(box(.18, .16, .18), Math.cos(a) * .22, .86, Math.sin(a) * .22).rotation.y = -a; }
  } else if (type === 'n') {
    add(body([[.28, .28], [.24, .44]], mat));
    const head = new THREE.Group(); root.add(head); head.position.set(0, .5, 0); head.rotation.x = 0;
    const neck = outlined(new THREE.CapsuleGeometry(.17, .34, 6, 14), mat, 1.1); neck.rotation.x = -.45; neck.position.set(0, .22, -.06); head.add(neck);
    const skull = box(.34, .3, .36); skull.position.set(0, .5, -.16); skull.rotation.x = -.15; head.add(skull);
    const snout = box(.26, .2, .3); snout.position.set(0, .44, -.4); snout.rotation.x = .25; head.add(snout);
    for (const s of [-1, 1]) {
      const ear = outlined(new THREE.ConeGeometry(.07, .17, 10), mat, 1.12); ear.position.set(s * .11, .72, -.06); head.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), new THREE.MeshBasicMaterial({ color: COL.line })); eye.position.set(s * .17, .55, -.26); head.add(eye);
    }
    const mane = box(.08, .38, .2, accent); mane.position.set(0, .38, .1); mane.rotation.x = -.4; head.add(mane);
    root.userData.faceFix = head; /* o cavalo olha para a frente (-z); o preto gira 180° */
  } else if (type === 'b') {
    add(body([[.2, .3], [.15, .5], [.22, .62], [.2, .8], [.1, .95]], mat));
    add(ball(.08, accent), 0, 1.0, 0);
    const slit = box(.05, .22, .4, toon(COL.line)); slit.position.set(.05, .72, 0); slit.rotation.z = -.7; root.add(slit);
  } else if (type === 'q') {
    add(body([[.22, .3], [.16, .55], [.3, .78], [.26, .9], [.3, 1.02]], mat));
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(ball(.07, accent), Math.cos(a) * .27, 1.08, Math.sin(a) * .27); }
    add(ball(.11, accent), 0, 1.13, 0);
  } else if (type === 'k') {
    add(body([[.22, .3], [.17, .55], [.3, .8], [.26, .92], [.3, 1.02]], mat));
    add(box(.1, .34, .1, accent), 0, 1.2, 0); add(box(.3, .1, .1, accent), 0, 1.24, 0);
  }
  root.traverse(o => { if (o.isMesh) o.castShadow = false; });
  root.scale.setScalar(.92);
  root.userData.type = type; root.userData.color = color;
  if (type === 'n' && color === 'b') root.rotation.y = Math.PI;
  return root;
}

export function createBoard3D(host, { onSquare } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  host.appendChild(renderer.domElement); renderer.domElement.className = 'b3d-canvas';
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(34, 1, .1, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xffd2a8, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(-4, 9, 6); scene.add(sun);

  /* base + moldura */
  const frame = outlined(new THREE.BoxGeometry(9.3, .5, 9.3), toon(COL.frame), 1.012); frame.position.y = -.38; scene.add(frame);
  const top = outlined(new THREE.BoxGeometry(8.5, .12, 8.5), toon(COL.frameTop), 1.01); top.position.y = -.07; scene.add(top);
  const tiles = new THREE.Group(); scene.add(tiles);
  const tileMeshes = [];
  for (let f = 0; f < 8; f++) for (let r = 1; r <= 8; r++) {
    const sq = FILES[f] + r, dark = (f + r) % 2 === 1;
    const m = new THREE.Mesh(new THREE.BoxGeometry(.98, .14, .98), toon(dark ? COL.dark : COL.light));
    const p = sqPos(sq); m.position.set(p.x, 0, p.z); m.userData.sq = sq; m.userData.base = dark ? COL.dark : COL.light; tiles.add(m); tileMeshes.push(m);
  }
  const marks = new THREE.Group(); scene.add(marks);
  const piecesG = new THREE.Group(); scene.add(piecesG);

  let cur = {}, anims = [], view = { az: 0, el: 52, tAz: 0, tEl: 52, drag: false, moved: 0 }, running = false, t0 = performance.now();
  function place() {
    const R = 17.5, az = view.az * Math.PI / 180, el = view.el * Math.PI / 180;
    cam.position.set(Math.sin(az) * Math.cos(el) * R, Math.sin(el) * R, Math.cos(az) * Math.cos(el) * R); cam.lookAt(0, .2, 0);
  }
  function resize() { const w = host.clientWidth || 400, h = host.clientHeight || 400; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(host); resize();

  /* entrada */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects([...piecesG.children, ...tileMeshes], true)[0]; if (!hit) return null;
    let o = hit.object; while (o && !o.userData.sq) o = o.parent; return o ? o.userData.sq : null;
  }
  let px = 0, py = 0;
  const cv = renderer.domElement;
  cv.addEventListener('pointerdown', e => { view.drag = true; view.moved = 0; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!view.drag) return; const dx = e.clientX - px, dy = e.clientY - py; view.moved += Math.abs(dx) + Math.abs(dy); px = e.clientX; py = e.clientY; view.tAz = Math.max(-40, Math.min(40, view.tAz - dx * .3)); view.tEl = Math.max(28, Math.min(75, view.tEl + dy * .25)); });
  cv.addEventListener('pointerup', e => { view.drag = false; if (view.moved < 6) { const sq = pick(e); if (sq && onSquare) onSquare(sq); } });
  cv.addEventListener('pointerleave', () => { view.drag = false; });

  function setPiece(sq, type, color) {
    const g = makePiece(type, color); const p = sqPos(sq); g.position.set(p.x, .07, p.z); g.userData.sq = sq; piecesG.add(g); cur[sq] = g;
    g.scale.setScalar(.01); anims.push({ o: g, t: 0, d: .35, k: 'pop' }); return g;
  }
  function moveTo(g, sq) {
    const p = sqPos(sq), from = g.position.clone(); g.userData.sq = sq; anims.push({ o: g, t: 0, d: .42, k: 'move', from, to: new THREE.Vector3(p.x, .07, p.z) });
  }
  function update(board, { sel, legal = [], last, check } = {}) {
    const want = {}; board.forEach((row, r) => row.forEach((c, f) => { if (c) want[FILES[f] + (8 - r)] = c; }));
    /* a peça do último lance anda em vez de reaparecer */
    if (last && cur[last.from] && want[last.to] && want[last.to].type === cur[last.from].userData.type && want[last.to].color === cur[last.from].userData.color) {
      const g = cur[last.from], old = cur[last.to]; delete cur[last.from];
      if (old) { delete cur[last.to]; anims.push({ o: old, t: 0, d: .3, k: 'kill' }); }
      cur[last.to] = g; moveTo(g, last.to);
    }
    for (const sq of Object.keys(cur)) { const w = want[sq], g = cur[sq]; if (!w || w.type !== g.userData.type || w.color !== g.userData.color) { delete cur[sq]; anims.push({ o: g, t: 0, d: .25, k: 'kill' }); } }
    for (const sq of Object.keys(want)) if (!cur[sq]) setPiece(sq, want[sq].type, want[sq].color);
    /* marcações */
    marks.clear();
    const flat = (sq, color, op = .55, y = .09) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.96, .96), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op })); m.rotation.x = -Math.PI / 2; const p = sqPos(sq); m.position.set(p.x, .082 + y * .01, p.z); marks.add(m); };
    if (last) { flat(last.from, COL.last, .5); flat(last.to, COL.last, .5); }
    if (sel) flat(sel, COL.sel, .75, 1);
    if (check) flat(check, COL.check, .7, 2);
    legal.forEach(sq => { const cap = !!want[sq]; const m = new THREE.Mesh(cap ? new THREE.TorusGeometry(.36, .06, 8, 28) : new THREE.CylinderGeometry(.15, .15, .06, 20), new THREE.MeshBasicMaterial({ color: COL.mv })); if (cap) m.rotation.x = Math.PI / 2; const p = sqPos(sq); m.position.set(p.x, .16, p.z); m.userData.mv = 1; marks.add(m); });
    wake();
  }

  function tick(now) {
    const dt = Math.min(.05, (now - (tick.l || now)) / 1000); tick.l = now;
    if (!view.drag && Math.abs(view.tAz) < 40) { view.tAz *= .995; }
    view.az += (view.tAz - view.az) * .12; view.el += (view.tEl - view.el) * .12; place();
    const t = (now - t0) / 1000;
    for (const k in cur) cur[k].position.y = .07 + Math.sin(t * 2 + cur[k].position.x) * .012 + (cur[k].userData.hop || 0);
    marks.children.forEach(m => { if (m.userData.mv) m.scale.setScalar(1 + Math.sin(t * 5) * .08); });
    anims = anims.filter(a => {
      a.t += dt; const k = Math.min(1, a.t / a.d), e = 1 - Math.pow(1 - k, 3);
      if (a.k === 'pop') a.o.scale.setScalar(.92 * e);
      if (a.k === 'move') { a.o.position.lerpVectors(a.from, a.to, e); a.o.userData.hop = Math.sin(Math.PI * k) * .7; a.o.position.y = a.from.y + Math.sin(Math.PI * k) * .7; if (k >= 1) a.o.userData.hop = 0; }
      if (a.k === 'kill') { a.o.scale.setScalar(Math.max(.001, .92 * (1 - e))); a.o.position.y += dt * 2; if (k >= 1) { piecesG.remove(a.o); } }
      return k < 1;
    });
    renderer.render(scene, cam);
    if (running) requestAnimationFrame(tick);
  }
  function wake() { if (!running && vis) { running = true; requestAnimationFrame(tick); } }
  let vis = false;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) wake(); else running = false; }, { rootMargin: '120px' }).observe(host);
  place();
  return { update, resize, dom: cv };
}
