import { useState } from "react";
import { Demo, type Lang } from "./kit";

// Luvut 8.4 ja 14.4: rakenne valitaan tehtävän mukaan, ja jokainen ominaisuus tuo omat osansa.
// Kysymykset ja seuraukset ovat kirjan suosituksia; demo kokoaa ne yhteen.
const IDS = ["steps", "multi", "data", "act", "irrev", "untrusted", "private", "out"] as const;
type Id = (typeof IDS)[number];
const TEXT = {
  fi: {
    q: { steps: "Askeleet tiedetään etukäteen", multi: "Tehtävä vaatii useita askeleita", data: "Vastaus tarvitsee organisaation omaa tietoa", act: "Järjestelmä tekee toimia muissa järjestelmissä", irrev: "Osa toimista on peruuttamattomia", untrusted: "Järjestelmä lukee epäluotettavaa sisältöä (sähköposti, verkko, issue)", private: "Järjestelmä näkee yksityistä dataa", out: "Järjestelmä voi viestiä ulos (HTTP, sähköposti)" },
    one: ["Yksi kutsu", "Yksi hyvä kehote riittää; mittaa ennen kuin lisäät rakennetta."], flow: ["Työnkulku", "Koodi ohjaa ennalta tunnetut askeleet luotettavammin kuin malli."], agent: ["Agentti", "Askeleita ei tiedetä etukäteen, joten malli ohjaa etenemistä. Tarvitaan askel-, token- ja kustannusrajat."],
    rag: "Haku (RAG) käyttäjän oikeuksin", tools: "Työkalut vähimmin oikeuksin", hitl: "Ihmisen hyväksyntä peruuttamattomille toimille", log: "Jokaisen työkalukutsun kirjaus", data: "Epäluotettava sisältö dataksi, ei ohjeiksi", eval: "Eval ennen ja jälkeen muutoksen",
    title: "Mikä rakenne tehtävälle?", note: "Kokoaa lukujen 8–14 suositukset", group: "Tehtävän ominaisuudet", shape: "Rakenne", ch: "Luku", chL: "luku", parts: "Tarvittavat osat",
    tri: "tappava kolmikko", triT: "Epäluotettava sisältö, yksityinen data ja ulospäin viestintä ovat samassa järjestelmässä. Poista yksi niistä (luku 13.1).", n: (s: string, k: number) => `${s}, ${k} osaa.`, hint: "Valitse ominaisuuksia nähdäksesi, miten rakenne muuttuu.",
  },
  en: {
    q: { steps: "The steps are known in advance", multi: "The task needs several steps", data: "The answer needs the organisation's own data", act: "The system takes actions in other systems", irrev: "Some actions are irreversible", untrusted: "The system reads untrusted content (email, web, issue)", private: "The system sees private data", out: "The system can communicate externally (HTTP, email)" },
    one: ["A single call", "One good prompt is enough; measure before you add structure."], flow: ["Workflow", "Code drives known steps more reliably than the model."], agent: ["Agent", "The steps are not known in advance, so the model drives the progress. Step, token and cost limits are needed."],
    rag: "Retrieval (RAG) with the user's permissions", tools: "Tools with least privilege", hitl: "Human approval for irreversible actions", log: "Logging of every tool call", data: "Untrusted content as data, not instructions", eval: "Eval before and after a change",
    title: "Which structure for the task?", note: "Collects the recommendations of chapters 8–14", group: "Properties of the task", shape: "Structure", ch: "Chapter", chL: "chapter", parts: "Parts needed",
    tri: "lethal trifecta", triT: "Untrusted content, private data and external communication are in the same system. Remove one of them (chapter 13.1).", n: (s: string, k: number) => `${s}, ${k} parts.`, hint: "Select properties to see how the structure changes.",
  },
};

export default function ArchitecturePicker({ lang = "fi" }: { lang?: Lang }) {
  const L = TEXT[lang];
  const [on, setOn] = useState<Record<Id, boolean>>({ steps: true, multi: false, data: true, act: false, irrev: false, untrusted: false, private: false, out: false });
  const t = (id: Id) => setOn({ ...on, [id]: !on[id] });
  const kind = !on.multi ? "one" : on.steps ? "flow" : "agent";
  const shape = { name: L[kind][0], why: L[kind][1], ch: kind === "one" ? "8.4" : kind === "flow" ? "8.2" : "8" };
  const trifecta = on.untrusted && on.private && on.out;
  const parts = [
    on.data && { name: L.rag, ch: "5, 14.1" },
    on.act && { name: L.tools, ch: "9, 13.4" },
    on.irrev && { name: L.hitl, ch: "13.4" },
    (on.act || kind === "agent") && { name: L.log, ch: "12.8" },
    on.untrusted && { name: L.data, ch: "13.1" },
    { name: L.eval, ch: "11" },
  ].filter(Boolean) as { name: string; ch: string }[];
  return (
    <Demo title={L.title} note={L.note} lang={lang}>
      <div className="demo-choice" role="group" aria-label={L.group} style={{ marginTop: 12 }}>
        {IDS.map((id) => <button key={id} type="button" className="btn demo-toggle" aria-pressed={on[id]} onClick={() => t(id)}>{L.q[id]}</button>)}
      </div>
      <div className="demo-cols">
        <div className="demo-card on">
          <p className="demo-note">{L.shape}</p>
          <p style={{ fontSize: "1.25rem", fontWeight: 700 }}>{shape.name}</p>
          <p style={{ fontSize: "0.9375rem" }}>{shape.why} <span className="demo-note">{L.ch} {shape.ch}</span></p>
        </div>
        <div className="demo-card">
          <p className="demo-note">{L.parts}</p>
          <ul style={{ margin: "6px 0 0", paddingLeft: "1.2em", fontSize: "0.9375rem" }}>
            {parts.map((p) => <li key={p.name}>{p.name} <span className="demo-note">({L.chL} {p.ch})</span></li>)}
          </ul>
        </div>
      </div>
      <p role="status" className="demo-status">
        {trifecta
          ? <><span className="demo-tag demo-bad">{L.tri}</span> {L.triT}</>
          : <><strong>{L.n(shape.name, parts.length)}</strong> {L.hint}</>}
      </p>
    </Demo>
  );
}
