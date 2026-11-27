import { useEffect, useRef, useState } from "react";
import { Demo, Range, fi } from "./kit";
import { responseTime } from "../../lib/demos";

// UI/UX luku 7.2 ja AI-luku 12.1: T ≈ TTFT + (N − 1) · TPOT. Suoratoisto näyttää ensimmäiset sanat TTFT:n jälkeen,
// odotustila vasta ajassa T. Tilarivi ilmoittaa vain alun ja lopun, ei jokaista sanaa (ruudunlukija).
// Havainnollistuksessa yksi sana vastaa yhtä tokenia.
const TEXT = "Tilaus on lähetetty, ja se saapuu noutopisteeseen kahden arkipäivän kuluessa. Saat tekstiviestin, kun paketti on noudettavissa. ";
const WORDS = TEXT.split(" ").filter(Boolean);

export default function StreamingDemo() {
  const [ttft, setTtft] = useState(1), [tpot, setTpot] = useState(0.03), [n, setN] = useState(150);
  const [t, setT] = useState<number | null>(null), [stopped, setStopped] = useState<number | null>(null);
  const start = useRef(0), raf = useRef(0);
  const total = responseTime(ttft, tpot, n);
  const words = Array.from({ length: n }, (_, i) => WORDS[i % WORDS.length]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const run = () => {
    cancelAnimationFrame(raf.current); setStopped(null); start.current = performance.now();
    const tick = () => { const e = (performance.now() - start.current) / 1000; setT(e); if (e < total) raf.current = requestAnimationFrame(tick); };
    raf.current = requestAnimationFrame(tick);
  };
  const shown = (at: number) => (at < ttft ? 0 : Math.min(n, 1 + Math.floor((at - ttft) / tpot)));
  const running = t !== null && t < total, streamAt = stopped ?? t ?? 0;
  const status = t === null ? `Paina Lähetä. Vastaus kestää ${fi(total, 1)} s.`
    : running ? "Vastaus syntyy…" : `Valmis. Suoratoistossa ensimmäinen teksti näkyi ${fi(ttft, 1)} s:n kohdalla, odotustilassa ${fi(total, 1)} s:n kohdalla.`;
  const pane = { minHeight: 150, maxHeight: 220, overflow: "auto" } as const;
  return (
    <Demo title="Suoratoisto vai odotus" note="1 sana ≈ 1 token havainnollistuksessa">
      <div className="demo-controls">
        <Range label="Aika ensimmäiseen tokeniin (TTFT)" value={ttft} min={0.2} max={3} step={0.1} onChange={setTtft} show={`${fi(ttft, 1)} s`} />
        <Range label="Aika tokenia kohden (TPOT)" value={tpot} min={0.01} max={0.06} step={0.005} onChange={setTpot} show={`${fi(tpot * 1000, 0)} ms`} />
        <Range label="Vastauksen pituus" value={n} min={20} max={300} step={10} onChange={setN} show={`${n} tokenia`} />
      </div>
      <div className="demo-cols">
        <div className="demo-card" style={pane}>
          <p className="demo-note">Odotetaan koko vastaus</p>
          <p>{t !== null && t >= total ? words.join(" ") : t !== null ? "Ladataan…" : ""}</p>
        </div>
        <div className="demo-card" style={pane}>
          <p className="demo-note">Suoratoisto{stopped !== null ? " (pysäytetty)" : ""}</p>
          <p>{t !== null ? words.slice(0, shown(streamAt)).join(" ") : ""}</p>
        </div>
      </div>
      <p role="status" className="demo-status"><strong>{status}</strong></p>
      <div className="chip-row" style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-primary" onClick={run}>Lähetä</button>
        <button type="button" className="btn" disabled={!running || stopped !== null} onClick={() => setStopped(t)}>Pysäytä suoratoisto</button>
      </div>
    </Demo>
  );
}
