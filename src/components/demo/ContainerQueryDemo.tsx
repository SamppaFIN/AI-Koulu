import { useEffect, useRef, useState } from "react";
import { Demo, Range, fmt, type Lang } from "./kit";

// UI/UX luku 6.6: kortti vaihtaa asettelua säiliön leveyden mukaan, ei näkymän. Säännöt ovat site.css:ssä
// (.cqd-*): yli 18rem kaksi saraketta, yli 30rem lisäksi tietosarake.
export default function ContainerQueryDemo({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang);
  const [w, setW] = useState(100), box = useRef<HTMLDivElement>(null);
  const [px, setPx] = useState(0), [vw, setVw] = useState(0);
  useEffect(() => {
    const el = box.current; if (!el) return;
    // Sisäleveys: clientWidth miinus .cqd-boxin vaakatäyte 2 · 10 px; container query mittaa juuri tätä
    const ro = new ResizeObserver(() => { setPx(el.clientWidth - 20); setVw(innerWidth); });
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const rem = 16, cols = px > 30 * rem ? 3 : px > 18 * rem ? 2 : 1;
  const layout = en ? ["one column", "two columns", "three columns"][cols - 1] : ["yksi sarake", "kaksi saraketta", "kolme saraketta"][cols - 1];
  return (
    <Demo title="Container query" note={en ? "The viewport width does not change" : "Näkymän leveys ei muutu"} lang={lang}>
      <div className="demo-controls">
        <Range label={en ? "Container width" : "Säiliön leveys"} value={w} min={35} max={100} step={5} onChange={setW} show={en ? `${w}%` : `${w} %`} />
      </div>
      <div ref={box} className="cqd-box" style={{ width: `${w}%` }}>
        <article className="cqd-card">
          <div className="cqd-img" aria-hidden="true" />
          <div><p style={{ fontWeight: 700 }}>{en ? "Chapter 6 · Modern UI" : "Luku 6 · Moderni UI"}</p><p className="demo-note">{en ? "Same component, same HTML." : "Sama komponentti, sama HTML."}</p></div>
          <p className="cqd-meta">12 min</p>
        </article>
      </div>
      <p role="status" className="demo-status">
        {en
          ? <><strong>Container inner width {fi(px, 0)} px: {layout}.</strong> The viewport stays at {fi(vw, 0)} px the whole time, so a media query would not have noticed the change.</>
          : <><strong>Säiliön sisäleveys {fi(px, 0)} px: {layout}.</strong> Näkymä on koko ajan {fi(vw, 0)} px, joten mediakysely ei olisi huomannut muutosta.</>}
      </p>
    </Demo>
  );
}
