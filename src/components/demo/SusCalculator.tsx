import { useId, useState } from "react";
import { Demo, fmt, type Lang } from "./kit";
import { susScore } from "../../lib/demos";

// UI/UX luku 8.2: parittomat väittämät pisteytetään vastaus − 1, parilliset 5 − vastaus, summa kerrotaan 2,5:llä.
// Väittämät on tiivistetty aiheiksi; alkuperäinen kysely on lähteessä. Keskiarvo 68 on luvun lähteestä.
const ITEMS = [
  "käyttäisin usein", "tarpeettoman monimutkainen", "helppo käyttää", "tarvitsisin tukihenkilön", "toiminnot sopivat yhteen",
  "liian epäjohdonmukainen", "useimmat oppisivat nopeasti", "kömpelö käyttää", "tunsin oloni varmaksi", "paljon opeteltavaa ennen käyttöä",
];
const ITEMS_EN = [
  "would use often", "unnecessarily complex", "easy to use", "would need a support person", "functions fit together",
  "too inconsistent", "most would learn quickly", "awkward to use", "felt confident", "a lot to learn before use",
];

export default function SusCalculator({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang);
  const [a, setA] = useState<number[]>(Array(10).fill(3)), base = useId();
  const score = susScore(a), part = (i: number) => (i % 2 === 0 ? a[i] - 1 : 5 - a[i]);
  return (
    <Demo title={en ? "SUS calculator" : "SUS-laskuri"} note={en ? "1 = strongly disagree, 5 = strongly agree" : "1 = täysin eri mieltä, 5 = täysin samaa mieltä"} lang={lang}>
      <ol style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexDirection: "column", gap: 8 }}>
        {(en ? ITEMS_EN : ITEMS).map((t, i) => (
          <li key={i}>
            <fieldset style={{ border: 0, padding: 0, margin: 0, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 12px" }}>
              <legend style={{ float: "left", width: "min(100%, 360px)", fontSize: "0.9375rem" }}>
                {i + 1}. {t} <span className="demo-note">({i % 2 === 0 ? (en ? "positive" : "myönteinen") : (en ? "negative" : "kielteinen")}, {part(i)}/4 {en ? "pt" : "p."})</span>
              </legend>
              <span style={{ display: "flex", gap: 4 }}>
                {[1, 2, 3, 4, 5].map((v) => (
                  <label key={v} className="btn demo-radio" style={{ minWidth: 44, padding: 0, justifyContent: "center", ...(a[i] === v ? { background: "var(--gold)", color: "var(--on-gold)", borderColor: "var(--gold)" } : {}) }}>
                    <input type="radio" className="visually-hidden" name={`${base}-${i}`} value={v} checked={a[i] === v} onChange={() => setA(a.map((x, j) => (j === i ? v : x)))} />
                    {v}
                  </label>
                ))}
              </span>
            </fieldset>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" style={{ position: "relative", height: 28, marginTop: 14, borderRadius: 8, background: "var(--bg-deep)", border: "1px solid var(--line)" }}>
        <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${score}%`, background: "var(--gold)", borderRadius: 7 }} />
        <span style={{ position: "absolute", left: "68%", top: -4, bottom: -4, width: 2, background: "var(--holo)" }} />
      </div>
      <p role="status" className="demo-status">
        <strong>SUS = {fi(score, 1)}.</strong>{" "}
        {en ? <>The vertical line is the average of about 500 studies, 68. The score is not a percentage: {score >= 68 ? "the result is above the average" : "the result is below the average"}.</>
          : <>Pystyviiva on noin 500 tutkimuksen keskiarvo 68. Luku ei ole prosentti: {score >= 68 ? "tulos on keskiarvon yläpuolella" : "tulos jää keskiarvon alle"}.</>}
      </p>
    </Demo>
  );
}
