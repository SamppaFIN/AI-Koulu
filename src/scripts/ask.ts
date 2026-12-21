// Kysy: paikallinen aikomuksen tunnistus ilman kielimallia. Lähteet: luvut, sanasto ja insinöörien esittelyt.
import type { SiteData } from "./site";
import type { Who } from "../data/crew";
import { norm, lang } from "./util";

type Msg = { who: Who | "me"; text: string; href?: string; label?: string };

export function start(D: SiteData, state: Record<string, unknown>) {
  const dlg = document.getElementById("ask-dialog") as HTMLDialogElement;
  const log = document.getElementById("ask-log")!, form = document.getElementById("ask-form") as HTMLFormElement;
  const input = document.getElementById("ask-q") as HTMLInputElement;
  const st = { asked: 0, last: null as null | string, tips: 0 };
  state.ask = st;

  const add = (m: Msg) => {
    const li = document.createElement("li");
    if (m.who === "me") { li.className = "me"; li.textContent = m.text; }
    else {
      const P = lang() === "en" ? D.personasEn : D.personas;
      const b = document.createElement("b"); b.textContent = P[m.who].name + " "; b.style.color = P[m.who].color;
      li.append(b, document.createTextNode(m.text));
      if (m.href) { const a = document.createElement("a"); a.href = m.href; a.textContent = m.label ?? "Avaa"; li.append(" ", a); }
    }
    log.append(li); log.scrollTop = log.scrollHeight;
  };
  document.addEventListener("crew:line", (e) => { const d = (e as CustomEvent).detail; add({ who: d.who, text: d.text }); });

  // Hakusanat ilman ääkkösiä, koska kysymys normalisoidaan
  // Kysymyssanat eivät kerro aiheesta, joten ne ohitetaan
  const STOP = new Set(["mita", "mika", "mitka", "missa", "mista", "miten", "miksi", "kuinka", "monta", "onko", "kuka", "joka", "jossa", "tama", "sita", "luvussa", "tarkoittaa", "ovat", "oleva"]);
  const words = (s: string) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w));
  const stem = (w: string) => w.slice(0, Math.max(4, w.length - 2));
  const answerFi = (q: string): Msg[] => {
    const n = " " + norm(q) + " ", qs = words(q).map(stem);
    if (/\b(kuka|keita|kuk|insinoor|ktesib|heron|hypat)/.test(n))
      return (["ktesibios", "heron", "hypatia"] as Who[]).map((w) => ({ who: w, text: `Olen ${D.personas[w].name}, ${D.personas[w].role}.` }));
    if (/\b(mista aloit|aloita|aloitus|ensimm)/.test(n)) {
      const c = D.chapters[0];
      return [{ who: "heron", text: `Aloita luvusta ${c.n}, ${c.title}. Luvut 1–3 ovat pohja kaikelle muulle.`, href: D.base + c.path, label: "Luku " + c.n },
        { who: "hypatia", text: "Jos jokin aihe on jo tuttu, karttapainikkeesta näet kaikki luvut ja voit hypätä suoraan." }];
    }
    if (/\b(kartta|navig)/.test(n)) return [{ who: "heron", text: "Kartta on yläpalkin astrolabipainikkeen takana. Siinä ovat kaikki luvut osittain." }];
    if (/\b(piilo|nayta insin)/.test(n)) return [{ who: "ktesibios", text: "Tämän ikkunan yläreunassa on Piilota insinöörit -painike. Emme loukkaannu." }];
    // Vinkit autonomisten agenttien rakentamiseen: luvun 15 vinkki:-keskustelujen repliikit vuorotellen
    if (/\b(vinkk|neuvo)/.test(n)) {
      const tips = Object.entries(D.lines).filter(([key]) => key.startsWith("vinkki:")).flatMap(([, ls]) => ls);
      const ch = D.chapters.find((c) => c.path === "ai-architecture/15-autonomiset-agentit/");
      if (tips.length) {
        const t = tips[st.tips++ % tips.length];
        return [ch ? { who: t.who, text: t.text, href: D.base + ch.path, label: "Luku " + ch.n } : { who: t.who, text: t.text }];
      }
    }
    // Sanasto: termi tai sen tunniste kysymyksessä
    const g = D.glossary.find((x) => n.includes(" " + norm(x.term) + " ") || n.includes(" " + x.id.replace(/-/g, " ") + " "))
      ?? D.glossary.find((x) => words(x.term).some((w) => qs.includes(stem(w))));
    // Luku: otsikon osumat painavat kaksinkertaisesti kuvaukseen ja tageihin verrattuna
    const score = (c: SiteData["chapters"][number]) => 2 * words(c.title).filter((w) => qs.includes(stem(w))).length + words(c.keys).filter((w) => qs.includes(stem(w))).length;
    const ch = D.chapters.map((c) => ({ c, s: score(c) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s)[0]?.c;
    const out: Msg[] = [];
    if (g) out.push({ who: "heron", text: `${g.term}: ${g.shortDef}`, href: `${D.base}sanasto/#${g.id}`, label: "Sanastossa" });
    if (ch) out.push({ who: "ktesibios", text: `Tästä kerrotaan luvussa ${ch.n}, ${ch.title}.`, href: D.base + ch.path, label: "Luku " + ch.n });
    if (out.length) return out;
    return [{ who: "hypatia", text: "En tunnista kysymystä, enkä halua arvata. Kokeile sivuston hakua.", href: `${D.base}haku/?q=${encodeURIComponent(q)}`, label: "Hae" }];
  };

  // Englanninkieliset aikomukset: samat toiminnot, englanninkielinen sanasto ja lukujen englanninkieliset otsikot
  const STOP_EN = new Set(["what", "which", "where", "when", "how", "many", "why", "does", "the", "and", "for", "chapter", "mean", "means", "about", "covers", "cover", "are", "with", "this", "that", "explain"]);
  const wordsEn = (s: string) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP_EN.has(w));
  const answerEn = (q: string): Msg[] => {
    const n = " " + norm(q) + " ", qs = wordsEn(q).map(stem);
    if (/\b(who are|who is|engineer|ktesib|heron|hypat)/.test(n))
      return (["ktesibios", "heron", "hypatia"] as Who[]).map((w) => ({ who: w, text: `I'm ${D.personasEn[w].name}, ${D.personasEn[w].role}.` }));
    if (/\b(where (do|should) i start|start|begin|first)/.test(n)) {
      const c = D.chapters[0];
      return [{ who: "heron", text: `Start with chapter ${c.n}, ${c.titleEn}. Chapters 1–3 are the foundation for everything else.`, href: D.base + c.path, label: "Chapter " + c.n },
        { who: "hypatia", text: "If a topic is already familiar, the map button lists every chapter so you can jump straight there." }];
    }
    if (/\b(map|navigat)/.test(n)) return [{ who: "heron", text: "The map is behind the astrolabe button in the top bar. It lists every chapter by part." }];
    if (/\b(hide|show the engineers)/.test(n)) return [{ who: "ktesibios", text: "There is a Hide the engineers button at the top of this window. We won't be offended." }];
    if (/\b(tip|tips|advice)\b/.test(n)) {
      const tips = Object.entries(D.linesEn).filter(([key]) => key.startsWith("vinkki:")).flatMap(([, ls]) => ls);
      const ch = D.chapters.find((c) => c.path === "ai-architecture/15-autonomiset-agentit/");
      if (tips.length) {
        const t = tips[st.tips++ % tips.length];
        return [ch ? { who: t.who, text: t.text, href: D.base + ch.path, label: "Chapter " + ch.n } : { who: t.who, text: t.text }];
      }
    }
    const g = D.glossaryEn.find((x) => n.includes(" " + norm(x.term) + " ") || n.includes(" " + x.id.replace(/-/g, " ") + " "))
      ?? D.glossaryEn.find((x) => wordsEn(x.term).some((w) => qs.includes(stem(w))));
    const score = (c: SiteData["chapters"][number]) => 2 * wordsEn(c.titleEn).filter((w) => qs.includes(stem(w))).length + wordsEn(c.keysEn).filter((w) => qs.includes(stem(w))).length;
    const ch = D.chapters.map((c) => ({ c, s: score(c) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s)[0]?.c;
    const out: Msg[] = [];
    if (g) out.push({ who: "heron", text: `${g.term}: ${g.shortDef}`, href: `${D.base}sanasto/#en-${g.id}`, label: "In the glossary" });
    if (ch) out.push({ who: "ktesibios", text: `This is covered in chapter ${ch.n}, ${ch.titleEn}.`, href: D.base + ch.path, label: "Chapter " + ch.n });
    if (out.length) return out;
    return [{ who: "hypatia", text: "I don't recognise the question, and I'd rather not guess. Try the site search.", href: `${D.base}haku/?q=${encodeURIComponent(q)}`, label: "Search" }];
  };
  const answer = (q: string) => (lang() === "en" ? answerEn(q) : answerFi(q));

  const ask = (q: string) => {
    const t = q.trim(); if (!t) return;
    add({ who: "me", text: t });
    for (const m of answer(t)) add(m);
    st.asked++; st.last = t;
  };
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); input.value = ""; });
  for (const b of document.querySelectorAll<HTMLButtonElement>("#ask-chips button")) b.addEventListener("click", () => ask(b.textContent!));
  document.getElementById("ask-btn")!.addEventListener("click", () => { dlg.showModal(); input.focus(); });
  dlg.addEventListener("close", () => (document.getElementById("ask-btn") as HTMLElement).focus());
}
