import { useState } from "react";
import { Demo } from "./kit";

// Luvut 8.4 ja 14.4: rakenne valitaan tehtävän mukaan, ja jokainen ominaisuus tuo omat osansa.
// Kysymykset ja seuraukset ovat kirjan suosituksia; demo kokoaa ne yhteen.
const Q = [
  { id: "steps", label: "Askeleet tiedetään etukäteen" },
  { id: "multi", label: "Tehtävä vaatii useita askeleita" },
  { id: "data", label: "Vastaus tarvitsee organisaation omaa tietoa" },
  { id: "act", label: "Järjestelmä tekee toimia muissa järjestelmissä" },
  { id: "irrev", label: "Osa toimista on peruuttamattomia" },
  { id: "untrusted", label: "Järjestelmä lukee epäluotettavaa sisältöä (sähköposti, verkko, issue)" },
  { id: "private", label: "Järjestelmä näkee yksityistä dataa" },
  { id: "out", label: "Järjestelmä voi viestiä ulos (HTTP, sähköposti)" },
] as const;
type Id = (typeof Q)[number]["id"];

export default function ArchitecturePicker() {
  const [on, setOn] = useState<Record<Id, boolean>>({ steps: true, multi: false, data: true, act: false, irrev: false, untrusted: false, private: false, out: false });
  const t = (id: Id) => setOn({ ...on, [id]: !on[id] });
  const shape = !on.multi ? { name: "Yksi kutsu", why: "Yksi hyvä kehote riittää; mittaa ennen kuin lisäät rakennetta.", ch: "8.4" }
    : on.steps ? { name: "Työnkulku", why: "Koodi ohjaa ennalta tunnetut askeleet luotettavammin kuin malli.", ch: "8.2" }
    : { name: "Agentti", why: "Askeleita ei tiedetä etukäteen, joten malli ohjaa etenemistä. Tarvitaan askel-, token- ja kustannusrajat.", ch: "8" };
  const trifecta = on.untrusted && on.private && on.out;
  const parts = [
    on.data && { name: "Haku (RAG) käyttäjän oikeuksin", ch: "5, 14.1" },
    on.act && { name: "Työkalut vähimmin oikeuksin", ch: "9, 13.4" },
    on.irrev && { name: "Ihmisen hyväksyntä peruuttamattomille toimille", ch: "13.4" },
    (on.act || shape.name === "Agentti") && { name: "Jokaisen työkalukutsun kirjaus", ch: "12.8" },
    on.untrusted && { name: "Epäluotettava sisältö dataksi, ei ohjeiksi", ch: "13.1" },
    { name: "Eval ennen ja jälkeen muutoksen", ch: "11" },
  ].filter(Boolean) as { name: string; ch: string }[];
  return (
    <Demo title="Mikä rakenne tehtävälle?" note="Kokoaa lukujen 8–14 suositukset">
      <div className="demo-choice" role="group" aria-label="Tehtävän ominaisuudet" style={{ marginTop: 12 }}>
        {Q.map((q) => <button key={q.id} type="button" className="btn demo-toggle" aria-pressed={on[q.id]} onClick={() => t(q.id)}>{q.label}</button>)}
      </div>
      <div className="demo-cols">
        <div className="demo-card on">
          <p className="demo-note">Rakenne</p>
          <p style={{ fontSize: "1.25rem", fontWeight: 700 }}>{shape.name}</p>
          <p style={{ fontSize: "0.9375rem" }}>{shape.why} <span className="demo-note">Luku {shape.ch}</span></p>
        </div>
        <div className="demo-card">
          <p className="demo-note">Tarvittavat osat</p>
          <ul style={{ margin: "6px 0 0", paddingLeft: "1.2em", fontSize: "0.9375rem" }}>
            {parts.map((p) => <li key={p.name}>{p.name} <span className="demo-note">(luku {p.ch})</span></li>)}
          </ul>
        </div>
      </div>
      <p role="status" className="demo-status">
        {trifecta
          ? <><span className="demo-tag demo-bad">tappava kolmikko</span> Epäluotettava sisältö, yksityinen data ja ulospäin viestintä ovat samassa järjestelmässä. Poista yksi niistä (luku 13.1).</>
          : <><strong>{shape.name}, {parts.length} osaa.</strong> Valitse ominaisuuksia nähdäksesi, miten rakenne muuttuu.</>}
      </p>
    </Demo>
  );
}
