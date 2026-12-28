/* Golden Dome: models/golden-dome.glb com contornos, girando devagar */
import * as THREE from 'three';
import { GLTFLoader } from '../../vendor/loaders/GLTFLoader.js';
import { reduced } from './chamber.js';
export async function dome(host) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); host.append(r.domElement); r.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; host.style.position = 'relative';
  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 200), g = new THREE.Group(); s.add(g);
  s.add(new THREE.HemisphereLight(0xffffff, 0x9aa8ff, 1.5)); const sun = new THREE.DirectionalLight(0xfff1cf, 3.2); sun.position.set(-3, 4, 5); s.add(sun);
  const m = (await new GLTFLoader().loadAsync(new URL('../../models/golden-dome.glb', import.meta.url).href)).scene, box = new THREE.Box3().setFromObject(m), c = box.getCenter(new THREE.Vector3()), z = box.getSize(new THREE.Vector3());
  const gold = new THREE.MeshStandardMaterial({ color: 0xe0a92e, metalness: .35, roughness: .42, side: THREE.DoubleSide, flatShading: false }), line = new THREE.LineBasicMaterial({ color: 0x0a0f45 });
  m.traverse(o => { if (o.isMesh) { o.material = gold; if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 32), line)); } });
  m.position.sub(c); g.add(m); const k = 1 / z.y; g.scale.setScalar(k);
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; const need = Math.max(1, z.x * k / cam.aspect) * 1.08; cam.position.set(0, .12, need / 2 / Math.tan(14 * Math.PI / 180) + .25); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); r.render(s, cam); };
  new ResizeObserver(size).observe(host); size();
  let v = .25, drag = null, on = false, last = 0;
  host.addEventListener('pointerdown', e => { drag = e.clientX; host.setPointerCapture(e.pointerId); });
  host.addEventListener('pointermove', e => { if (drag == null) return; const d = e.clientX - drag; drag = e.clientX; g.rotation.y += d * .01; v = d * .5; r.render(s, cam); });
  for (const n of ['pointerup', 'pointercancel']) host.addEventListener(n, () => { drag = null; });
  const loop = t => { if (!on) return; const dt = Math.min(.05, (t - last) / 1000); last = t; if (drag == null && !reduced) { v += (.25 - v) * dt * 1.5; g.rotation.y += v * dt; } r.render(s, cam); requestAnimationFrame(loop); };
  new IntersectionObserver(e => { const n = e[0].isIntersecting; if (n && !on) { on = true; requestAnimationFrame(loop); } on = n; }).observe(host);
}
