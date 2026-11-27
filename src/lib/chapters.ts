// Lukujen haku ja demojen tunnistus sisältökokoelmista
import { getCollection, type CollectionEntry } from "astro:content";

export type Coll = "ai-architecture" | "ui-ux";
export type Chapter = CollectionEntry<"ai-architecture"> | CollectionEntry<"ui-ux">;

// Demon nimi luvun lähdetekstistä: wrapper-komponentin nimi → näkyvä nimi
const DEMOS: Record<string, string> = {
  TokenizerDemo: "Tokenisointi", ContextDemo: "Kontekstidemo", RAGPlayground: "RAG-leikkikenttä", AgentSimulation: "Agenttisimulaatio",
  MultimodalComparison: "Multimodaalivertailu", HicksLawGame: "Hickin laki", ContrastTool: "Kontrastityökalu", CLSDemo: "CLS",
  AccessibilityLab: "Saavutettavuuslabra", SkeletonStudio: "Skeleton-näkymät",
  CostCalculator: "Kustannuslaskuri",
  ToolCallStepper: "Työkalukutsu",
  LoraCalculator: "LoRA-laskuri",
  IntegrationGraph: "Integraatiot",
  VerifyLoop: "Tarkistussilmukka",
  PassKChart: "pass@k ja pass^k",
  KvCacheCalculator: "KV-välimuisti",
  BackoffSimulator: "Uudelleenyritykset",
  ArchitecturePicker: "Rakenteen valinta",
  ChainReliability: "Virheiden kertautuminen",
  ProblemDiscovery: "Testikäyttäjät",
  ContainerQueryDemo: "Container query",
  StreamingDemo: "Suoratoisto",
  SusCalculator: "SUS-laskuri",
  TokenPipeline: "Token-putki",
  BotLoopSimulator: "Bottisilmukka",
};
// Koodilohkot ohitetaan: UI/UX-luvun 6 esimerkkikoodi ei ole demo
const prose = (c: Chapter) => (c.body ?? "").replace(/```[\s\S]*?```/g, "");
export const demosOf = (c: Chapter) => Object.keys(DEMOS).filter((k) => new RegExp(`<${k}[\\s/>]`).test(prose(c))).map((k) => DEMOS[k]);
export const refsOf = (c: Chapter) => [...new Set([...(c.body ?? "").matchAll(/<Reference id="([^"]+)"/g)].map((m) => m[1]))];

export async function chapters(coll: Coll, { drafts = false } = {}) {
  const all = await getCollection(coll, (e) => drafts || e.data.published);
  return all.sort((a, b) => a.data.order - b.data.order);
}
export const PARTS = ["Perusteet", "Rakennusmallit", "Agentit", "Tuotanto"];
