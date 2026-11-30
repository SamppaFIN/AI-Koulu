import { useState } from "react";
import { Demo, Range, fmt, type Lang } from "./kit";
import { lora } from "../../lib/demos";

// Luku 6.2: W' = W + B · A. Täysi hienosäätö kouluttaa d · k parametria, LoRA r · (d + k).
// Matriisit piirretään mittakaavassa; jos B tai A olisi alle 3 pikseliä, se piirretään 3 pikselin levyisenä.
const RANKS = [1, 2, 4, 8, 16, 32, 64, 128, 256];

export default function LoraCalculator({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi, pct } = fmt(lang);
  const [d, setD] = useState(4096), [k, setK] = useState(4096), [ri, setRi] = useState(3);
  const r = RANKS[ri], v = lora(d, k, r);
  const S = 150 / Math.max(d, k), wW = k * S, wH = d * S, rp = Math.max(3, r * S), clamped = r * S < 3;
  const share = pct(v.ratio, v.ratio < 0.01 ? 2 : 1);
  const t = en
    ? { title: "LoRA calculator", note: "One weight matrix; same scale for all", d: "d (rows)", k: "k (columns)", r: "r (rank)", w: "W: d × k (frozen)", ba: "B · A (trained)", thick: "B and A are thickened to be visible",
        sum: `Full: ${fi(v.full, 0)} parameters. LoRA: ${fi(v.lora, 0)} parameters (${share}).`, rest: "LoRA parameters grow linearly with r and d + k, full fine-tuning with the product d · k." }
    : { title: "LoRA-laskuri", note: "Yksi painomatriisi; mittakaava sama kaikille", d: "d (rivit)", k: "k (sarakkeet)", r: "r (aste)", w: "W: d × k (jäädytetty)", ba: "B · A (koulutetaan)", thick: "B ja A on paksunnettu näkyviksi",
        sum: `Täysi: ${fi(v.full, 0)} parametria. LoRA: ${fi(v.lora, 0)} parametria (${share}).`, rest: "LoRA-parametrit kasvavat r:n ja d + k:n mukaan lineaarisesti, täysi hienosäätö tulon d · k mukaan." };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Range label={t.d} value={d} min={1024} max={16_384} step={512} onChange={setD} show={fi(d, 0)} />
        <Range label={t.k} value={k} min={1024} max={16_384} step={512} onChange={setK} show={fi(k, 0)} />
        <Range label={t.r} value={ri} min={0} max={RANKS.length - 1} onChange={setRi} show={String(r)} />
      </div>
      <svg className="demo-chart" viewBox="0 0 390 192" aria-hidden="true">
        <text x="10" y="14" fontSize="11" fill="var(--muted)">{t.w}</text>
        <rect x="10" y="22" width={wW} height={wH} rx="3" fill="var(--surface-2)" stroke="var(--line)" />
        <text x="180" y="14" fontSize="11" fill="var(--muted)">{t.ba}</text>
        <rect x="180" y="22" width={rp} height={wH} rx="2" fill="var(--gold)" />
        <rect x={194 + rp} y="22" width={wW} height={rp} rx="2" fill="var(--holo)" />
        <text x={186 + rp} y={34 + wH} fontSize="10" fill="var(--gold)">B: d × r</text>
        <text x={194 + rp} y={34 + rp} fontSize="10" fill="var(--holo)">A: r × k</text>
        {clamped && <text x="10" y="186" fontSize="10" fill="var(--muted)">{t.thick}</text>}
      </svg>
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.rest}
      </p>
    </Demo>
  );
}
