import { createContext, useContext, useId, type ReactNode } from "react";

// Demojen yhteiset palat: kehys, liukusäädin, numerokenttä, valintapainikkeet ja viivakaavio.
// Kaavio on koriste ruudunlukijalle (aria-hidden); samat luvut kerrotaan tekstinä tilarivillä.

export const fi = (x: number, d = 2) => x.toLocaleString("fi-FI", { maximumFractionDigits: d, minimumFractionDigits: 0 });
export const pct = (x: number, d = 0) => `${fi(x * 100, d)} %`;

// Kieli: demo saa lang-propin wrapperilta (englanninkielinen MDX antaa lang="en"). Luvut muotoillaan kielen mukaan.
export type Lang = "fi" | "en";
export const fmt = (lang: Lang = "fi") => {
  const n = (x: number, d = 2) => x.toLocaleString(lang === "en" ? "en-US" : "fi-FI", { maximumFractionDigits: d, minimumFractionDigits: 0 });
  return { n, pct: (x: number, d = 0) => (lang === "en" ? `${n(x * 100, d)}%` : `${n(x * 100, d)} %`) };
};
const LangCtx = createContext<Lang>("fi");
export const useLang = () => useContext(LangCtx);

export function Demo({ title, note, lang = "fi", children }: { title: string; note?: string; lang?: Lang; children: ReactNode }) {
  const id = useId();
  return (
    <LangCtx.Provider value={lang}>
    <div className="demo" aria-labelledby={id} lang={lang}>
      <div className="demo-head"><h3 id={id}>{title}</h3>{note && <p className="demo-note">{note}</p>}</div>
      {children}
    </div>
    </LangCtx.Provider>
  );
}

export function Range({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: string }) {
  const id = useId(), { n } = fmt(useLang());
  return (
    <div className="demo-field">
      <label htmlFor={id}>{label}<output htmlFor={id}>{show ?? n(value)}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export function Num({ label, value, min = 0, step = 1, onChange }: { label: string; value: number; min?: number; step?: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className="demo-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" inputMode="decimal" min={min} step={step} value={value} onChange={(e) => { const v = Number(e.target.value); if (Number.isFinite(v) && v >= min) onChange(v); }} />
    </div>
  );
}

export function Choice<T extends string | number>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="demo-field">
      <span>{label}</span>
      <div className="demo-choice" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={String(o.value)} type="button" className="btn" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export type Series = { name: string; color: string; points: [number, number][]; dash?: boolean };

// Viivakaavio: x lineaarisesti xMin–xMax, y 0–yMax. Pystyviiva merkitsee valitun x:n.
export function LineChart({ series, xMin = 0, xMax, yMax = 1, xLabel, yTicks = [0, 0.5, 1], yFmt, marker }:
  { series: Series[]; xMin?: number; xMax: number; yMax?: number; xLabel: string; yTicks?: number[]; yFmt?: (v: number) => string; marker?: number }) {
  const F = fmt(useLang()), fi = F.n, yf = yFmt ?? ((v: number) => F.pct(v));
  const W = 320, H = 170, L = 40, R = 10, T = 10, B = 30;
  const x = (v: number) => L + ((v - xMin) / (xMax - xMin)) * (W - L - R), y = (v: number) => T + (1 - v / yMax) * (H - T - B);
  return (
    <>
      <svg className="demo-chart" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="var(--line)" strokeWidth="1" />
            <text x={L - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">{yf(t)}</text>
          </g>
        ))}
        <text x={L} y={H - 8} fontSize="10" fill="var(--muted)">{fi(xMin)}</text>
        <text x={W - R} y={H - 8} fontSize="10" fill="var(--muted)" textAnchor="end">{fi(xMax)}</text>
        <text x={(L + W - R) / 2} y={H - 8} fontSize="10" fill="var(--muted)" textAnchor="middle">{xLabel}</text>
        {marker !== undefined && <line x1={x(marker)} x2={x(marker)} y1={T} y2={H - B} stroke="var(--text)" strokeWidth="1" strokeDasharray="3 3" />}
        {series.map((s) => (
          <polyline key={s.name} fill="none" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dash ? "6 4" : undefined} strokeLinejoin="round"
            points={s.points.map(([a, b]) => `${x(a).toFixed(1)},${y(Math.min(b, yMax)).toFixed(1)}`).join(" ")} />
        ))}
        {marker !== undefined && series.map((s) => { const p = s.points.find(([a]) => a === marker); return p ? <circle key={s.name} cx={x(p[0])} cy={y(Math.min(p[1], yMax))} r="4" fill={s.color} /> : null; })}
      </svg>
      <ul className="demo-legend">
        {series.map((s) => <li key={s.name}><span aria-hidden="true" style={{ width: 18, height: 0, borderTop: `3px ${s.dash ? "dashed" : "solid"} ${s.color}` }} />{s.name}</li>)}
      </ul>
    </>
  );
}

// Pinottu palkki: osuudet näkyvät väreinä, ja legenda kertoo arvot tekstinä
export function Stack({ parts }: { parts: { label: string; value: number; color: string; text: string }[] }) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  return (
    <>
      <div className="demo-stack" aria-hidden="true">
        {parts.map((p) => <span key={p.label} style={{ flexBasis: `${(p.value / total) * 100}%`, background: p.color }} />)}
      </div>
      <ul className="demo-legend">
        {parts.map((p) => <li key={p.label}><span aria-hidden="true" style={{ width: 14, height: 14, borderRadius: 4, background: p.color }} />{p.label}: {p.text}</li>)}
      </ul>
    </>
  );
}

// Lähdelinkit datasta (aikakehä, visat). Viitteet ratkaistaan Astro-puolella, ja saareke saa vain tarvitsemansa.
export type Cite = { id: string; label: string; url: string; title: string };
export function Sources({ ids, sources, label }: { ids?: string[]; sources: Record<string, Cite>; label: string }) {
  const list = (ids ?? []).map((id) => sources[id]).filter(Boolean);
  if (list.length === 0) return null;
  return (
    <p className="muted" style={{ fontSize: "0.875rem", margin: "0.5rem 0 0" }}>
      {label}: {list.map((c, i) => <span key={c.id}>{i > 0 && ", "}<a className="ref" href={c.url} title={c.title}>{c.label}</a></span>)}
    </p>
  );
}
