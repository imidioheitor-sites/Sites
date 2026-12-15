/* Liquid glass do kit (React Bits GlassSurface, versão do kit-ia-heitor 2 / 01-12-2026) aplicado ao vidro que o site já tem.
   Não embrulha o conteúdo: só liga em cada peça de vidro
   1) a refração de borda (filtro SVG com mapa de deslocamento e separação RGB, backdrop-filter:url(#id)) no Chromium;
   2) as camadas "sheen" (brilho diagonal) e "rim" (aro de luz) do kit, em todos os navegadores.
   Safari/Firefox ficam no vidro fosco que já existia + sheen/rim. Respeita prefers-reduced-transparency. */
(() => {
  const SEL = [
    '.ct-card:not(.ct-phone)', '.glassbtn', '.mplayer', '.hero-card', '.hero-foot', '.glass', '.rg-cap',
    '#techStage .t-panel', '#proj .muon', '#proj .inkpanel', '.macpanel', '.s3item', '.p-guest', '#nav'
  ].join(',');
  const NS = 'http://www.w3.org/2000/svg';
  const RT = matchMedia('(prefers-reduced-transparency: reduce)').matches;
  const ua = navigator.userAgent;
  const svgOK = (() => {
    if (/Firefox/.test(ua) || (/Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg/.test(ua))) return false;
    const d = document.createElement('div'); d.style.backdropFilter = 'url(#x)'; return d.style.backdropFilter !== '';
  })();
  let uid = 0, defs;

  /* mesmo mapa do GlassSurface: vermelho na horizontal, azul na vertical, miolo neutro borrado */
  function mapURL(w, h, r, o) {
    const edge = Math.min(w, h) * (o.borderWidth * 0.5), rr = Math.min(r, Math.min(w, h) / 2);
    const s = `<svg viewBox="0 0 ${w} ${h}" xmlns="${NS}"><defs>` +
      `<linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>` +
      `<linearGradient id="b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>` +
      `<filter id="s" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${o.blur}"/></filter></defs>` +
      `<rect width="${w}" height="${h}" fill="black"/>` +
      `<rect width="${w}" height="${h}" rx="${rr}" fill="url(#r)"/>` +
      `<rect width="${w}" height="${h}" rx="${rr}" fill="url(#b)" style="mix-blend-mode:difference"/>` +
      `<rect x="${edge}" y="${edge}" width="${Math.max(0, w - edge * 2)}" height="${Math.max(0, h - edge * 2)}" rx="${rr}" fill="hsl(0 0% ${o.brightness}% / ${o.opacity})" filter="url(#s)"/></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(s);
  }

  function filter(id, o) {
    if (!defs) {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
      defs = document.createElementNS(NS, 'defs'); svg.appendChild(defs); document.body.appendChild(svg);
    }
    const f = document.createElementNS(NS, 'filter');
    f.id = id; f.setAttribute('color-interpolation-filters', 'sRGB');
    ['x', 'y'].forEach(a => f.setAttribute(a, '0%')); ['width', 'height'].forEach(a => f.setAttribute(a, '100%'));
    const ch = (n, m) => `<feDisplacementMap in="SourceGraphic" in2="map" scale="${o.scale + o.off[n]}" xChannelSelector="R" yChannelSelector="G" result="d${n}"/>` +
      `<feColorMatrix in="d${n}" type="matrix" values="${m}" result="c${n}"/>`;
    f.innerHTML = '<feImage x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map"/>' +
      ch(0, '1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0') + ch(1, '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0') + ch(2, '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0') +
      '<feBlend in="c0" in2="c1" mode="screen" result="rg"/><feBlend in="rg" in2="c2" mode="screen" result="out"/>' +
      `<feGaussianBlur in="out" stdDeviation="${o.displace}"/>`;
    defs.appendChild(f);
    return f.querySelector('feImage');
  }

  function layers(el) {
    if (el.querySelector(':scope>.lg-sheen')) return;
    const a = document.createElement('i'); a.className = 'lg-sheen'; a.setAttribute('aria-hidden', 'true');
    const b = document.createElement('i'); b.className = 'lg-rim'; b.setAttribute('aria-hidden', 'true');
    el.prepend(a, b);
  }

  function apply(el) {
    if (el._lg) return; el._lg = 1;
    const cs = getComputedStyle(el);
    if (cs.position === 'static') el.style.position = 'relative';
    el.classList.add('lg');
    layers(el);
    new MutationObserver(() => layers(el)).observe(el, { childList: true });
    if (!svgOK || RT) return;
    const big = el.offsetWidth * el.offsetHeight > 120000;
    /* pílulas: lente forte e nítida; painéis grandes: lente na borda + fosco para o texto continuar legível */
    const o = big ? { borderWidth: .05, brightness: 50, opacity: .93, blur: 11, displace: 2.4, scale: -120, off: [0, 8, 16] }
                  : { borderWidth: .07, brightness: 50, opacity: .93, blur: 11, displace: .6, scale: -180, off: [0, 10, 20] };
    const id = 'lgf' + (++uid), img = filter(id, o);
    const upd = () => {
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 20;
      img.setAttribute('href', mapURL(Math.round(r.width), Math.round(r.height), rad, o));
    };
    upd(); new ResizeObserver(upd).observe(el);
    const sat = big ? 1.5 : 1.8;
    el.style.setProperty('-webkit-backdrop-filter', `url(#${id}) saturate(${sat})`);
    el.style.setProperty('backdrop-filter', `url(#${id}) saturate(${sat})`);
    el.classList.add('lg-svg');
  }

  function init() { document.querySelectorAll(SEL).forEach(apply); }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', init); else init();
  addEventListener('load', init);
  window.__liquid = { init, svgOK };
})();
