/* Xadrez: visitante de brancas contra o Stockfish, com abertura Najdorf. Tabuleiro em js/chess3d.js */
import { Chess } from '../../vendor/chess/chess.js';
import { createBoard3D } from '../../js/chess3d.js';
import { BOOK } from './opening-book.js';
export function chess({ host, status, again, form, L }) {
  const G = new Chess(); let sel = null, last = null, busy = false, wait = null, sf = null, game = 0;
  let tried = false; const engine = () => { if (tried) return; tried = true; try { /* 7 MB: só baixa quando alguém joga */
    sf = new Worker('vendor/stockfish/stockfish.js'); sf.onerror = () => { sf = null; if (wait) wait(null); };
    sf.onmessage = e => { const l = String(e.data || ''); if (l === 'uciok') sf.postMessage('setoption name Skill Level value 16'); if (l.startsWith('bestmove') && wait) wait(l.split(' ')[1]); };
    sf.postMessage('uci');
  } catch { sf = null; } };
  /* sem motor (navegador bloqueou o worker): captura mais valiosa ou lance qualquer */
  const simple = () => { const V = { p: 1, n: 3, b: 3, r: 5, q: 9 }, ms = G.moves({ verbose: true }).map(m => [m, (V[m.captured] || 0) + (m.san.includes('#') ? 99 : 0) + Math.random()]).sort((a, b) => b[1] - a[1]); return ms.length ? G.move(ms[0][0]) : null; };
  async function reply() {
    const b = BOOK[G.history().join(' ')]; if (b) try { return G.move(b); } catch {}
    if (!sf) return simple();
    const id = game, uci = await new Promise(ok => { const t = setTimeout(() => { sf = null; ok(null); }, 6000); wait = u => { clearTimeout(t); wait = null; ok(u); }; sf.postMessage('position fen ' + G.fen()); sf.postMessage('go movetime 700'); });
    if (id !== game) return null;
    try { return uci && uci !== '(none)' ? G.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }) : simple(); } catch { return simple(); }
  }
  const board = createBoard3D(host, { onSquare: tap });
  const king = () => { for (const r of G.board()) for (const c of r) if (c && c.type === 'k' && c.color === G.turn()) return c.square; };
  function say() {
    status.textContent = G.isCheckmate() ? (G.turn() === 'w' ? L('Checkmate. I win this one.', 'Xeque-mate. Essa foi minha.') : L('Checkmate. You win!', 'Xeque-mate. Você venceu!')) : G.isGameOver() ? L('Draw.', 'Empate.') : G.turn() === 'b' ? L('Thinking…', 'Pensando…') : G.inCheck() ? L('You’re in check.', 'Você está em xeque.') : L('Your move. Click a white piece, then a square.', 'Sua vez. Clique em uma peça branca e depois na casa.');
  }
  function draw() { board.update(G.board(), { sel, legal: sel ? G.moves({ square: sel, verbose: true }).map(m => m.to) : [], last, check: G.inCheck() ? king() : null }); say(); }
  async function tap(sq) {
    engine(); if (busy || G.turn() !== 'w' || G.isGameOver()) return;
    if (sel && sel !== sq) {
      let m = null; try { m = G.move({ from: sel, to: sq, promotion: 'q' }); } catch {}
      if (m) { last = m; sel = null; draw(); if (G.isGameOver()) return; busy = true; const id = game; await new Promise(r => setTimeout(r, 550)); if (id !== game) return; const r = await reply(); if (id !== game) return; if (r) last = r; busy = false; draw(); return; }
    }
    const p = G.get(sq); sel = p && p.color === 'w' ? sq : null; draw();
  }
  /* lance digitado, para quem usa teclado: e4, Nf3, O-O ou e2e4 */
  form.addEventListener('submit', e => {
    e.preventDefault(); const f = form.elements.mv, v = f.value.trim(); if (!v || busy || G.turn() !== 'w') return;
    const k = v.toLowerCase().replace(/0/g, 'o').replace(/[+#x=]/g, ''), m = G.moves({ verbose: true }).find(m => m.san.replace(/[+#x=]/g, '') === v.replace(/0/g, 'O').replace(/[+#x=]/g, '')) || G.moves({ verbose: true }).find(m => m.san.toLowerCase().replace(/[+#x=]/g, '') === k || m.from + m.to === k);
    if (!m) { status.textContent = L('That move isn’t possible here. Try something like e4 or Nf3.', 'Esse lance não é possível aqui. Tente algo como e4 ou Nf3.'); return; }
    f.value = ''; sel = m.from; tap(m.to);
  });
  again.addEventListener('click', () => { game++; G.reset(); sel = last = null; busy = false; if (wait) wait(null); draw(); });
  draw(); window.__chess = { G, tap };
  return { say };
}
