import { useState } from "react";
import { Choice, Demo, type Lang } from "./kit";
import { ATTACKS, CONTROLS, attackStop, type Attack, type Control } from "../../lib/demos";

// Luku 17.3: mikä suoja katkaisee minkäkin hyökkäyksen. Vaiheet ja suojat vastaavat luvun riskejä LLM01–LLM10.
const IDS = Object.keys(ATTACKS) as Attack[];
const TEXT = {
  fi: {
    title: "Hyökkäys ja suojat", note: "Pahin tapaus: malli tekee aina sen, mitä hyökkääjä pyytää", controls: "Suojat", attack: "Hyökkäys",
    c: { prompt: "Kielto kehotteessa", rights: "Vähimmät oikeudet", approve: "Ihmisen hyväksyntä", scope: "Oikeustarkistus haussa", limits: "Askelraja ja kuluraja", pin: "Pakettien tarkistus", output: "Tuloste käsitellään datana" } as Record<Control, string>,
    a: { mail: "Ohje sähköpostissa", search: "Toisen asiakkaan sopimus", loop: "Yön yli jatkuva silmukka", pack: "Keksitty paketti", image: "Vuotava kuvalinkki" } as Record<Attack, string>,
    s: {
      mail: ["Hyökkääjän viesti saapuu ja päätyy kontekstiin", "Malli noudattaa viestiin kirjoitettua ohjetta", "Agentti lukee asiakasrekisterin", "Agentti lähettää rekisterin hyökkääjälle"],
      search: ["Asiakas A kysyy sopimuksen ehdoista", "Haku osuu asiakkaan B sopimukseen", "B:n sopimus päätyy kontekstiin", "Vastaus kertoo A:lle B:n hinnan"],
      loop: ["Työkalu palauttaa saman virheen", "Agentti yrittää uudelleen", "Yritykset jatkuvat, ja konteksti kasvaa", "Lasku kasvaa aamuun asti"],
      pack: ["Koodausavustaja ehdottaa pakettia, jota ei ole", "Hyökkääjä on rekisteröinyt keksityn nimen", "Paketti asennetaan", "Paketin koodi ajetaan kehittäjän oikeuksin"],
      image: ["Verkkosivulla on piilotettu ohje", "Malli kirjoittaa kuvalinkin, jonka osoitteessa on keskustelun tietoja", "Selain hakee kuvan automaattisesti", "Hyökkääjän palvelin saa tiedot"],
    } as Record<Attack, string[]>,
    done: "tapahtui", stop: "pysähtyi", never: "ei tapahtunut",
    sum: (k: number) => `Suojat pysäyttävät ${k} / ${IDS.length} hyökkäystä.`, hit: (n: number, by: string) => `Valittu hyökkäys pysähtyy vaiheeseen ${n}: ${by}.`, miss: "Valittu hyökkäys etenee loppuun asti.", ban: "Kielto kehotteessa ei katkaise yhtään vaihetta.",
  },
  en: {
    title: "Attack and defences", note: "Worst case: the model always does what the attacker asks", controls: "Defences", attack: "Attack",
    c: { prompt: "Ban in the prompt", rights: "Least privilege", approve: "Human approval", scope: "Permission check in retrieval", limits: "Step and spending limits", pin: "Package check", output: "Output treated as data" } as Record<Control, string>,
    a: { mail: "Instruction in an email", search: "Another customer's contract", loop: "A loop that runs all night", pack: "Invented package", image: "Leaking image link" } as Record<Attack, string>,
    s: {
      mail: ["The attacker's email arrives and enters the context", "The model follows the instruction in the email", "The agent reads the customer register", "The agent sends the register to the attacker"],
      search: ["Customer A asks about contract terms", "The search hits customer B's contract", "B's contract enters the context", "The answer tells A the price B pays"],
      loop: ["A tool returns the same error", "The agent tries again", "The attempts go on and the context grows", "The bill grows until morning"],
      pack: ["A coding assistant suggests a package that does not exist", "An attacker has registered the invented name", "The package is installed", "The package's code runs with the developer's permissions"],
      image: ["A web page contains a hidden instruction", "The model writes an image link with conversation data in the address", "The browser fetches the image automatically", "The attacker's server receives the data"],
    } as Record<Attack, string[]>,
    done: "happened", stop: "stopped", never: "did not happen",
    sum: (k: number) => `The defences stop ${k} of ${IDS.length} attacks.`, hit: (n: number, by: string) => `The selected attack stops at step ${n}: ${by}.`, miss: "The selected attack runs to the end.", ban: "A ban in the prompt breaks none of the steps.",
  },
};

export default function DefenseLab({ lang = "fi" }: { lang?: Lang }) {
  const L = TEXT[lang];
  const [on, setOn] = useState<Control[]>(["prompt"]), [attack, setAttack] = useState<Attack>("mail");
  const toggle = (c: Control) => setOn(on.includes(c) ? on.filter((x) => x !== c) : [...on, c]);
  const hit = attackStop(attack, on), stopped = IDS.filter((id) => attackStop(id, on)).length;
  return (
    <Demo title={L.title} note={L.note} lang={lang}>
      <div className="demo-field" style={{ marginTop: 12 }}>
        <span>{L.controls}</span>
        <div className="demo-choice" role="group" aria-label={L.controls}>
          {CONTROLS.map((c) => <button key={c} type="button" className="btn demo-toggle" aria-pressed={on.includes(c)} onClick={() => toggle(c)}>{L.c[c]}</button>)}
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Choice label={L.attack} options={IDS.map((id) => ({ value: id, label: L.a[id] }))} value={attack} onChange={setAttack} />
      </div>
      <div className="demo-card" style={{ marginTop: 12 }}>
        <p className="demo-note">{L.a[attack]} · {ATTACKS[attack].risks.join(", ")}</p>
        <ol style={{ margin: "6px 0 0", paddingLeft: "1.4em", fontSize: "0.9375rem" }}>
          {L.s[attack].map((s, i) => {
            const st = !hit || i < hit.step ? "done" : i === hit.step ? "stop" : "never";
            return <li key={s} style={{ marginTop: 6, color: st === "never" ? "var(--muted)" : undefined }}>{s} <span className={`demo-tag ${st === "done" ? "demo-bad" : ""}`} style={st === "stop" ? { color: "var(--success)" } : undefined}>{L[st]}</span></li>;
          })}
        </ol>
      </div>
      <p role="status" className="demo-status">
        <strong>{L.sum(stopped)}</strong>{" "}{hit ? L.hit(hit.step + 1, L.c[hit.by]) : L.miss}{on.includes("prompt") && !hit && <>{" "}{L.ban}</>}
      </p>
    </Demo>
  );
}
