import { useState } from "react";
import { Choice, Demo, Range, type Lang } from "./kit";
import { integrations } from "../../lib/demos";

// Luku 9.1: ilman yhteistä protokollaa pahimmillaan M · N integraatiota, protokollalla M + N toteutusta.
export default function IntegrationGraph({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en";
  const [m, setM] = useState(4), [n, setN] = useState(6), [mode, setMode] = useState<"pairs" | "mcp">("pairs");
  const v = integrations(m, n), W = 320, H = 200;
  const ay = (i: number) => 20 + (i + 0.5) * ((H - 40) / m), by = (j: number) => 20 + (j + 0.5) * ((H - 40) / n);
  const hubX = W / 2, hubY = H / 2;
  return (
    <Demo title={en ? "Integrations without a protocol and with MCP" : "Integraatiot ilman protokollaa ja MCP:llä"} lang={lang}>
      <div className="demo-controls">
        <Range label={en ? "Applications (M)" : "Sovelluksia (M)"} value={m} min={1} max={8} onChange={setM} />
        <Range label={en ? "Systems (N)" : "Järjestelmiä (N)"} value={n} min={1} max={10} onChange={setN} />
        <Choice label={en ? "Connection" : "Liitäntätapa"} value={mode} onChange={setMode} options={[{ value: "pairs", label: en ? "No protocol" : "Ilman protokollaa" }, { value: "mcp", label: en ? "Shared protocol" : "Yhteinen protokolla" }]} />
      </div>
      <svg className="demo-chart" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {mode === "pairs"
          ? Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => <line key={`${i}-${j}`} x1="58" y1={ay(i)} x2={W - 64} y2={by(j)} stroke="var(--danger)" strokeOpacity="0.7" strokeWidth="1.5" />))
          : <>
              {Array.from({ length: m }, (_, i) => <line key={`a${i}`} x1="58" y1={ay(i)} x2={hubX - 22} y2={hubY} stroke="var(--success)" strokeWidth="1.5" />)}
              {Array.from({ length: n }, (_, j) => <line key={`b${j}`} x1={hubX + 22} y1={hubY} x2={W - 64} y2={by(j)} stroke="var(--success)" strokeWidth="1.5" />)}
              <rect x={hubX - 22} y={hubY - 14} width="44" height="28" rx="8" fill="var(--gold)" />
              <text x={hubX} y={hubY + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--on-gold)">MCP</text>
            </>}
        {Array.from({ length: m }, (_, i) => <g key={`ma${i}`}><rect x="8" y={ay(i) - 8} width="50" height="16" rx="5" fill="var(--holo)" /><text x="33" y={ay(i) + 4} textAnchor="middle" fontSize="10" fill="var(--on-gold)">{en ? "app" : "sovellus"}</text></g>)}
        {Array.from({ length: n }, (_, j) => <g key={`nb${j}`}><rect x={W - 64} y={by(j) - 7} width="60" height="14" rx="5" fill="var(--violet)" /><text x={W - 34} y={by(j) + 3.5} textAnchor="middle" fontSize="9.5" fill="var(--on-gold)">{en ? "system" : "järjestelmä"}</text></g>)}
      </svg>
      <p role="status" className="demo-status">
        {mode === "pairs"
          ? en ? <><strong>{v.pairs} integrations</strong> (M · N = {m} · {n}). Every new system needs {m} new integrations.</>
            : <><strong>{v.pairs} integraatiota</strong> (M · N = {m} · {n}). Jokainen uusi järjestelmä vaatii {m} uutta integraatiota.</>
          : en ? <><strong>{v.protocol} protocol implementations</strong> (M + N = {m} + {n}). A new system needs one implementation, and every application can use it.</>
            : <><strong>{v.protocol} protokollatoteutusta</strong> (M + N = {m} + {n}). Uusi järjestelmä vaatii yhden toteutuksen, ja kaikki sovellukset voivat käyttää sitä.</>}
      </p>
    </Demo>
  );
}
