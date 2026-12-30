"""Mede a fluidez (quadros por segundo) da entrada publicada da Korva neste computador.

Abre um navegador invisivel com um perfil temporario so dele. Nao toca no Chrome ou no Edge que
estiverem abertos, nao entra em conta nenhuma e nao manda dado nenhum: so abre a pagina publica.
Uso: python medir-fluidez.py [endereco] [arquivo de saida]
"""
import base64, json, os, shutil, socket, struct, subprocess, sys, tempfile, time, urllib.request

URL = sys.argv[1] if len(sys.argv) > 1 else "https://korva.higgsfield.app/"
SAIDA = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "fluidez.json")
PORTA = 9377
NAVEGADORES = [r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
               r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe", "/opt/pw-browsers/chromium"]


class Tela:
    """Conversa com a pagina pelo protocolo de depuracao, so com a biblioteca padrao."""
    def __init__(self, ws):
        resto = ws.split("://", 1)[1]
        casa, caminho = resto.split("/", 1)
        h, p = casa.split(":")
        self.s = socket.create_connection((h, int(p)), timeout=90)
        chave = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall(f"GET /{caminho} HTTP/1.1\r\nHost: {casa}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {chave}\r\nSec-WebSocket-Version: 13\r\n\r\n".encode())
        self.b = b""
        while b"\r\n\r\n" not in self.b:
            self.b += self.s.recv(4096)
        self.b = self.b.split(b"\r\n\r\n", 1)[1]
        self.n = 0

    def _le(self, q):
        while len(self.b) < q:
            d = self.s.recv(65536)
            if not d:
                raise ConnectionError("a pagina fechou")
            self.b += d
        r, self.b = self.b[:q], self.b[q:]
        return r

    def _quadro(self):
        partes = b""
        while True:
            a, c = self._le(2)
            t = c & 127
            if t == 126:
                t = struct.unpack(">H", self._le(2))[0]
            elif t == 127:
                t = struct.unpack(">Q", self._le(8))[0]
            d = self._le(t)
            if a & 15 in (8, 9, 10):
                continue
            partes += d
            if a & 128:
                return json.loads(partes)

    def pede(self, metodo, **p):
        self.n += 1
        m = json.dumps({"id": self.n, "method": metodo, "params": p}).encode()
        mask = os.urandom(4)
        t = len(m)
        cab = bytes([129]) + (bytes([128 | t]) if t < 126 else bytes([254]) + struct.pack(">H", t) if t < 65536 else bytes([255]) + struct.pack(">Q", t))
        self.s.sendall(cab + mask + bytes(x ^ mask[i % 4] for i, x in enumerate(m)))
        while True:
            r = self._quadro()
            if r.get("id") == self.n:
                if "error" in r:
                    raise RuntimeError(r["error"])
                return r["result"]

    def js(self, codigo):
        r = self.pede("Runtime.evaluate", expression=codigo, awaitPromise=True, returnByValue=True)
        if "exceptionDetails" in r:
            raise RuntimeError(json.dumps(r["exceptionDetails"])[:400])
        return r["result"].get("value")


MEDE = r"""
window.__mede = (ms, passo) => new Promise((fim) => {
  const t0 = performance.now(); let ult = t0, n = 0; const d = [];
  const f = (t) => { if (n) d.push(t - ult); ult = t; n++; const k = Math.min(1, (t - t0) / ms); if (passo) passo(k);
    if (k < 1) return requestAnimationFrame(f);
    d.sort((a, b) => a - b); const soma = d.reduce((a, b) => a + b, 0);
    fim({ fps: +(1000 * d.length / soma).toFixed(1), fps_nos_5pct_piores: +(1000 / d[Math.floor(d.length * 0.95)]).toFixed(1), maior_pausa_ms: Math.round(d[d.length - 1]) }); };
  requestAnimationFrame(f); });
window.__anda = (a, b) => { const alt = document.documentElement.scrollHeight - innerHeight; return (k) => scrollTo(0, alt * (a + (b - a) * k)); };
"""


def main():
    exe = next((n for n in NAVEGADORES if os.path.exists(n)), None)
    if not exe:
        sys.exit("nao achei Chrome nem Edge")
    perfil = tempfile.mkdtemp(prefix="korva-fluidez-")
    extra = ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] if os.name != "nt" else []
    nav = subprocess.Popen([exe, "--headless=new", f"--remote-debugging-port={PORTA}", f"--user-data-dir={perfil}", "--no-first-run", "--no-default-browser-check", "--mute-audio", "--window-size=1440,900", "--remote-allow-origins=*", *extra, "about:blank"],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    abre = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    laudo = {"endereco": URL, "navegador": os.path.basename(exe), "quando": time.strftime("%Y-%m-%d %H:%M:%S"), "telas": {}}
    try:
        for _ in range(60):
            try:
                laudo["versao"] = json.load(abre.open(f"http://127.0.0.1:{PORTA}/json/version", timeout=2))["Browser"]
                break
            except OSError:
                time.sleep(0.25)
        for nome, larg, alt, dpr, cel, freio in (("computador 1440x900", 1440, 900, 1, False, 1), ("celular 390x844, processador 4x mais lento", 390, 844, 3, True, 4)):
            pg = json.load(abre.open(urllib.request.Request(f"http://127.0.0.1:{PORTA}/json/new?about:blank", method="PUT"), timeout=5))
            t = Tela(pg["webSocketDebuggerUrl"])
            t.pede("Page.enable")
            t.pede("Emulation.setDeviceMetricsOverride", width=larg, height=alt, deviceScaleFactor=dpr, mobile=cel)
            t.pede("Emulation.setTouchEmulationEnabled", enabled=cel)
            t.pede("Emulation.setCPUThrottlingRate", rate=freio)
            t.pede("Page.addScriptToEvaluateOnNewDocument", source=MEDE)
            t.pede("Page.navigate", url=URL)
            for _ in range(80):
                if t.js("document.readyState === 'complete' && !!document.querySelector('[data-re]')"):
                    break
                time.sleep(0.2)
            r = {}
            laudo["placa"] = t.js("(()=>{const g=document.createElement('canvas').getContext('webgl');if(!g)return 'sem WebGL';const e=g.getExtension('WEBGL_debug_renderer_info');return e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER)})()")
            r["nome se formando a partir da voz"] = t.js("__mede(2200)")
            r["entrada parada, fundo e esfera vivos"] = t.js("__mede(2500)")
            r["rolando: as quinze barras"] = t.js("__mede(3000, __anda(0, .42))")
            time.sleep(1.5)
            r["rolando: a noite cai e as salas acendem"] = t.js("__mede(3000, __anda(.42, .72))")
            r["fabrica acesa, parada"] = t.js("__mede(2500)")
            r["rodape: faixa, texto em circulo e esfera"] = t.js("__mede(2500, __anda(.72, 1))")
            r["efeitos presentes"] = t.js("[...new Set([...document.querySelectorAll('[data-reactbits],[data-re]')].map(e=>e.dataset.re||e.dataset.reactbits))].sort().join(', ')")
            r["tem o predio em 3D"] = t.js("!!document.querySelector('.palco-predio canvas')")
            laudo["telas"][nome] = r
            t.pede("Page.close")
    finally:
        nav.terminate()
        try:
            nav.wait(8)
        except subprocess.TimeoutExpired:
            nav.kill()
        time.sleep(0.6)
        shutil.rmtree(perfil, ignore_errors=True)
    with open(SAIDA, "w", encoding="utf-8") as f:
        json.dump(laudo, f, ensure_ascii=False, indent=1)
    print(json.dumps(laudo, ensure_ascii=False, indent=1))


main()
