import { useEffect, useRef, useState } from "react";
import { Demo, Range, fmt, type Lang } from "./kit";
import { responseTime } from "../../lib/demos";

// UI/UX luku 7.2 ja AI-luku 12.1: T ≈ TTFT + (N − 1) · TPOT. Suoratoisto näyttää ensimmäiset sanat TTFT:n jälkeen,
// odotustila vasta ajassa T. Tilarivi ilmoittaa vain alun ja lopun, ei jokaista sanaa (ruudunlukija).
// Havainnollistuksessa yksi sana vastaa yhtä tokenia.
const TEXT = "Tilaus on lähetetty, ja se saapuu noutopisteeseen kahden arkipäivän kuluessa. Saat tekstiviestin, kun paketti on noudettavissa. ";
const TEXT_EN = "Your order has been sent, and it will arrive at the pickup point within two working days. You will get a text message when the parcel is ready for collection. ";

export default function StreamingDemo({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang), WORDS = (en ? TEXT_EN : TEXT).split(" ").filter(Boolean);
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
  const L = en
    ? { press: `Press Send. The response takes ${fi(total, 1)} s.`, going: "The response is being generated…", done: `Done. With streaming the first text appeared at ${fi(ttft, 1)} s, with waiting at ${fi(total, 1)} s.`,
        title: "Streaming or waiting", note: "1 word ≈ 1 token in this illustration", ttft: "Time to first token (TTFT)", tpot: "Time per token (TPOT)", len: "Response length", tok: "tokens", wait: "Waiting for the whole response", loading: "Loading…", stream: "Streaming", paused: " (stopped)", send: "Send", stop: "Stop streaming" }
    : { press: `Paina Lähetä. Vastaus kestää ${fi(total, 1)} s.`, going: "Vastaus syntyy…", done: `Valmis. Suoratoistossa ensimmäinen teksti näkyi ${fi(ttft, 1)} s:n kohdalla, odotustilassa ${fi(total, 1)} s:n kohdalla.`,
        title: "Suoratoisto vai odotus", note: "1 sana ≈ 1 token havainnollistuksessa", ttft: "Aika ensimmäiseen tokeniin (TTFT)", tpot: "Aika tokenia kohden (TPOT)", len: "Vastauksen pituus", tok: "tokenia", wait: "Odotetaan koko vastaus", loading: "Ladataan…", stream: "Suoratoisto", paused: " (pysäytetty)", send: "Lähetä", stop: "Pysäytä suoratoisto" };
  const status = t === null ? L.press : running ? L.going : L.done;
  const pane = { minHeight: 150, maxHeight: 220, overflow: "auto" } as const;
  return (
    <Demo title={L.title} note={L.note} lang={lang}>
      <div className="demo-controls">
        <Range label={L.ttft} value={ttft} min={0.2} max={3} step={0.1} onChange={setTtft} show={`${fi(ttft, 1)} s`} />
        <Range label={L.tpot} value={tpot} min={0.01} max={0.06} step={0.005} onChange={setTpot} show={`${fi(tpot * 1000, 0)} ms`} />
        <Range label={L.len} value={n} min={20} max={300} step={10} onChange={setN} show={`${n} ${L.tok}`} />
      </div>
      <div className="demo-cols">
        <div className="demo-card" style={pane}>
          <p className="demo-note">{L.wait}</p>
          <p>{t !== null && t >= total ? words.join(" ") : t !== null ? L.loading : ""}</p>
        </div>
        <div className="demo-card" style={pane}>
          <p className="demo-note">{L.stream}{stopped !== null ? L.paused : ""}</p>
          <p>{t !== null ? words.slice(0, shown(streamAt)).join(" ") : ""}</p>
        </div>
      </div>
      <p role="status" className="demo-status"><strong>{status}</strong></p>
      <div className="chip-row" style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-primary" onClick={run}>{L.send}</button>
        <button type="button" className="btn" disabled={!running || stopped !== null} onClick={() => setStopped(t)}>{L.stop}</button>
      </div>
    </Demo>
  );
}
