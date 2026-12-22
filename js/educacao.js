/* Seção 02 · Educação: o Golden Dome (Notre Dame) desenhado pelo mesmo visualizador em tinta do astronauta.
   Usa models/golden-dome.glb quando existir; senão, o modelo procedural de js/ink.js. */
import { Ink } from './ink.js';
const cv = document.getElementById('ink-dome');
if (cv) {
  try {
    const ink = new Ink(cv, { paper: '#ecebe7', ink: '#0c2340', lineWidth: 1.1, spin: 7, parallax: 0.03, crease: 28 });
    ink.U.uC1.value.set('#0c2340'); ink.U.uC2.value.set('#8a6a1f'); ink.U.uC3.value.set('#f2cf6b');
    Object.assign(ink.pose, { az: -30, el: 8, dist: 1.05, sx: 0, sy: -0.02, field: 0.85 }); Object.assign(ink.cam, ink.pose);
    ink.active = false;
    ink.show('dome', 'models/golden-dome.glb').then(() => { window.__dome = ink; }).catch(e => console.warn('dome', e));
    ink.enableDrag(cv);
    new IntersectionObserver(e => { ink.active = e[0].isIntersecting; }, { rootMargin: '150px' }).observe(document.getElementById('edu'));
  } catch (e) { console.warn('dome', e); }
}
