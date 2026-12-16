/* Player de som fixo no canto: música de fundo (jazz) e, quando existir, a gravação do Heitor ao piano.
   O visitante controla tocar/pausar, faixa e volume. Começa baixinho depois da escolha de idioma. */
(() => {
  const CFG = window.SITE_EXTRAS || {};
  const tracks = [{ src: 'audio/jazz.mp3', pt: 'Jazz ao fundo', en: 'Background jazz' }];
  if (CFG.pianoAudio) tracks.unshift({ src: 'audio/piano.mp3', pt: 'Heitor ao piano', en: 'Heitor on piano' });
  let i = 0, vol = .32;
  try { const v = parseFloat(localStorage.getItem('hi-vol')); if (v >= 0 && v <= 1) vol = v; } catch (e) {}
  const au = new Audio(); au.preload = 'none'; au.loop = tracks.length === 1; au.volume = vol;
  const el = document.createElement('div'); el.className = 'mplayer'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Player de música');
  el.innerHTML = `<button class="mp-play" type="button" aria-label="Tocar"><svg viewBox="0 0 24 24" class="i-play"><path d="M7 4.5v15l12-7.5z"/></svg><svg viewBox="0 0 24 24" class="i-pause"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button>
    <div class="mp-info"><span class="mp-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="mp-name mono"></span></div>
    ${tracks.length > 1 ? '<button class="mp-next" type="button" aria-label="Próxima faixa"><svg viewBox="0 0 24 24"><path d="M5 5v14l9-7zM16 5h3v14h-3z"/></svg></button>' : ''}
    <input class="mp-vol" type="range" min="0" max="1" step="0.01" aria-label="Volume">`;
  document.body.appendChild(el);
  const $ = s => el.querySelector(s), name = $('.mp-name'), vr = $('.mp-vol');
  vr.value = vol;
  const lang = () => document.body.classList.contains('lang-en') ? 'en' : 'pt';
  const label = () => { name.textContent = tracks[i][lang()]; };
  const load = k => { i = (k + tracks.length) % tracks.length; au.src = tracks[i].src; label(); };
  const sync = () => el.classList.toggle('on', !au.paused);
  const play = () => { if (!au.src) load(i); return au.play().catch(() => {}); };
  $('.mp-play').addEventListener('click', () => { au.paused ? play() : au.pause(); });
  const nx = $('.mp-next'); if (nx) nx.addEventListener('click', () => { const was = !au.paused; load(i + 1); if (was) play(); });
  au.addEventListener('ended', () => { load(i + 1); play(); });
  au.addEventListener('play', sync); au.addEventListener('pause', sync);
  vr.addEventListener('input', () => { au.volume = +vr.value; try { localStorage.setItem('hi-vol', vr.value); } catch (e) {} });
  new MutationObserver(label).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  load(0);
  /* chamado pelo main.js depois do clique no idioma (gesto do usuário libera o áudio) */
  window.__player = { start() { let off = false; try { off = localStorage.getItem('hi-music') === 'off'; } catch (e) {} if (!off) { au.volume = 0; play(); let v = 0; const t = setInterval(() => { v = Math.min(+vr.value, v + .02); au.volume = v; if (v >= +vr.value) clearInterval(t); }, 80); } }, audio: au };
  au.addEventListener('pause', () => { try { localStorage.setItem('hi-music', au.ended ? 'on' : 'off'); } catch (e) {} });
  au.addEventListener('play', () => { try { localStorage.setItem('hi-music', 'on'); } catch (e) {} });
})();
