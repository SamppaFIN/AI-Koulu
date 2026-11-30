"use client";

import { useState } from "react";

/**
 * Agenttisimulaatio: havainnollistaa ReAct-silmukkaa.
 * Agentti vastaanottaa tehtävän, päättää työkalun, suorittaa sen ja palauttaa tuloksen.
 */

type ToolType = "weather" | "calculator" | "search";

interface LogEntry {
  type: "thought" | "action" | "observation" | "result";
  content: string;
}

type Lang = "fi" | "en";
const TEXT = {
  fi: {
    cities: { helsinki: "Aurinkoista, 22°C, tuuli 3 m/s", tampere: "Puolipilvistä, 18°C, tuuli 5 m/s", turku: "Sadetta, 15°C, tuuli 8 m/s", oulu: "Pilvistä, 12°C, tuuli 6 m/s", default: "Aurinkoista, 20°C, tuuli 4 m/s" } as Record<string, string>,
    noCalc: "Virhe: ei laskettavaa", result: "Tulos", badCalc: "Virhe: kelpaamaton laskutoimitus",
    search: { rag: "RAG on Retrieval-Augmented Generation -arkkitehtuuri...", agentit: "Agentit ovat AI-järjestelmiä, jotka käyttävät työkaluja..." } as Record<string, string>, found: (q: string) => `Löytyi 5 tulosta haulle "${q}"`,
    task: (t: string) => `Tehtävä: "${t}". Valitsen sopivan työkalun...`, use: (n: string) => `Käytetään työkalua: ${n}`, input: (i: string) => `Syöte: "${i}"`, obs: (r: string) => `Työkalun tulos: ${r}`, final: (r: string) => `Lopullinen vastaus: Tehtävä suoritettu. ${r}`,
    tools: { weather: "🌤️ Sää-API", calculator: "🧮 Laskin", search: "🔍 Tietokantahaku" },
    tasks: [{ label: "Mikä on sää Helsingissä?", tool: "weather" as ToolType, input: "Helsinki" }, { label: "Paljonko on 15 * 7 + 3?", tool: "calculator" as ToolType, input: "15 * 7 + 3" }, { label: "Mitä RAG tarkoittaa?", tool: "search" as ToolType, input: "RAG" }],
    labels: { thought: "💭 Päättely", action: "⚡ Toiminta", observation: "👁️ Havainto", result: "✅ Tulos" } as Record<string, string>,
    title: "🤖 Agenttisimulaatio (ReAct-silmukka)", log: "Agenttiloki", empty: "Valitse tehtävä ylhäältä nähdäksesi agentin päättelysilmukan",
  },
  en: {
    cities: { helsinki: "Sunny, 22°C, wind 3 m/s", tampere: "Partly cloudy, 18°C, wind 5 m/s", turku: "Rain, 15°C, wind 8 m/s", oulu: "Cloudy, 12°C, wind 6 m/s", default: "Sunny, 20°C, wind 4 m/s" } as Record<string, string>,
    noCalc: "Error: nothing to calculate", result: "Result", badCalc: "Error: invalid expression",
    search: { rag: "RAG is the Retrieval-Augmented Generation architecture...", agents: "Agents are AI systems that use tools..." } as Record<string, string>, found: (q: string) => `Found 5 results for "${q}"`,
    task: (t: string) => `Task: "${t}". Choosing a suitable tool...`, use: (n: string) => `Using tool: ${n}`, input: (i: string) => `Input: "${i}"`, obs: (r: string) => `Tool result: ${r}`, final: (r: string) => `Final answer: Task completed. ${r}`,
    tools: { weather: "🌤️ Weather API", calculator: "🧮 Calculator", search: "🔍 Database search" },
    tasks: [{ label: "What's the weather in Helsinki?", tool: "weather" as ToolType, input: "Helsinki" }, { label: "What is 15 * 7 + 3?", tool: "calculator" as ToolType, input: "15 * 7 + 3" }, { label: "What does RAG mean?", tool: "search" as ToolType, input: "RAG" }],
    labels: { thought: "💭 Reasoning", action: "⚡ Action", observation: "👁️ Observation", result: "✅ Result" } as Record<string, string>,
    title: "🤖 Agent simulation (ReAct loop)", log: "Agent log", empty: "Choose a task above to see the agent's reasoning loop",
  },
};

function runTool(L: (typeof TEXT)["fi"], tool: ToolType, input: string): string {
  if (tool === "weather") return L.cities[input.toLowerCase().trim()] || L.cities.default;
  if (tool === "calculator") {
    try {
      // Turvallinen laskin — vain peruslaskutoimitukset
      const sanitized = input.replace(/[^0-9+\-*/().]/g, "");
      if (!sanitized) return L.noCalc;
      const result = Function(`"use strict"; return (${sanitized})`)();
      return `${L.result}: ${result}`;
    } catch {
      return L.badCalc;
    }
  }
  return L.search[input.toLowerCase().trim()] || L.found(input);
}

function simulateAgent(L: (typeof TEXT)["fi"], task: string, tool: ToolType, input: string): LogEntry[] {
  const result = runTool(L, tool, input);
  return [
    { type: "thought", content: L.task(task) },
    { type: "action", content: L.use(L.tools[tool]) },
    { type: "action", content: L.input(input) },
    { type: "observation", content: L.obs(result) },
    { type: "result", content: L.final(result) },
  ];
}

export default function AgentSimulation({ lang = "fi" }: { lang?: Lang }) {
  const L = TEXT[lang];
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runTask = (task: (typeof L.tasks)[0]) => {
    setLogs([]);
    setIsRunning(true);
    const newLogs = simulateAgent(L, task.label, task.tool, task.input);
    // Lisää logit yksi kerrallaan animaatiota varten
    newLogs.forEach((log, i) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, log]);
        if (i === newLogs.length - 1) setIsRunning(false);
      }, (i + 1) * 500);
    });
  };

  const typeStyles: Record<string, React.CSSProperties> = {
    thought: { borderLeftColor: "var(--color-info)", background: "color-mix(in oklab, var(--color-info) 8%, var(--color-bg))" },
    action: { borderLeftColor: "var(--color-accent)", background: "color-mix(in oklab, var(--color-accent) 8%, var(--color-bg))" },
    observation: { borderLeftColor: "var(--color-success)", background: "color-mix(in oklab, var(--color-success) 8%, var(--color-bg))" },
    result: { borderLeftColor: "var(--color-brand)", background: "color-mix(in oklab, var(--color-brand) 10%, var(--color-bg))" },
  };

  const typeLabels = L.labels;

  return (
    <div
      lang={lang}
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border)",
        borderRadius: "12px",
        padding: "1.5rem",
        marginBlock: "1.5rem",
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: "0.75rem" }}>
        {L.title}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
        {L.tasks.map((task) => (
          <button
            key={task.label}
            onClick={() => runTask(task)}
            disabled={isRunning}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              background: "var(--color-bg)",
              color: "var(--color-text)",
              cursor: isRunning ? "not-allowed" : "pointer",
              fontSize: "0.85rem",
              opacity: isRunning ? 0.6 : 1,
            }}
          >
            {task.label}
          </button>
        ))}
      </div>

      <div
        style={{
          background: "var(--color-bg)",
          borderRadius: "8px",
          border: "1px solid var(--color-border)",
          padding: "1rem",
          minHeight: "150px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
        }}
        role="log"
        aria-label={L.log}
      >
        {logs.length === 0 && (
          <p style={{ color: "var(--color-text-muted)", textAlign: "center", margin: "2rem 0" }}>
            {L.empty}
          </p>
        )}
        {logs.map((log, i) => (
          <div
            key={i}
            style={{
              padding: "0.5rem 0.75rem",
              marginBottom: "0.5rem",
              borderRadius: "6px",
              borderLeft: "3px solid var(--color-border)",
              ...typeStyles[log.type],
              animation: i === logs.length - 1 ? "fadeIn 0.3s ease" : "none",
            }}
          >
            <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--color-text-muted)" }}>
              {typeLabels[log.type]}
            </span>
            <p style={{ margin: "0.25rem 0 0 0", lineHeight: 1.5 }}>{log.content}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
