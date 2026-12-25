// The three engineers in English. Same keys, speakers and replies (`re`) as src/data/crew.ts; tests check the parity.
import type { Line, Who } from "../crew";

export const PERSONAS_EN: Record<Who, { name: string; role: string; color: string }> = {
  ktesibios: { name: 'Ktesibios', role: 'humorist · practical pitfalls', color: 'oklch(0.82 0.13 85)' },
  heron: { name: 'Heron', role: 'technical · how the mechanism works', color: 'oklch(0.84 0.11 200)' },
  hypatia: { name: 'Hypatia', role: 'philosopher and critic · limits and assumptions', color: 'oklch(0.80 0.10 300)' },
};

const k = (text: string, re?: string): Line => ({ who: 'ktesibios', text, re });
const h = (text: string, re?: string): Line => ({ who: 'heron', text, re });
const y = (text: string, re?: string): Line => ({ who: 'hypatia', text, re });

export const LINES_EN: Record<string, Line[]> = {
  welcome: [
    k("Hi, I'm Ktesibios. I'll tell you where people usually trip up in this topic."),
    h("I'm Heron. I explain how the mechanism works and under which conditions."),
    y("And I'm Hypatia. I ask when a method stops working and how you could measure it."),
    k('Point at a chapter or demo and we will tell you about it. Click us for comments, and use the Ask button to ask directly.'),
  ],
  hero: [
    h('The astrolabe in the background is an SVG drawing, and a WebGL shader paints the light on top. Without WebGL you see just the drawing.'),
    k('The alidade, the ruler, turns towards your pointer. It is the only thing here that moves on your command.', 'Heron'),
  ],
  parts: [
    k('Many people jump straight to agents. Without chapters 1–3, agent failures are hard to explain.'),
    h('The parts build in layers: the model, the application around it, the agent and finally production.', 'Ktesibios'),
    y('This order is one option. If you have already built a RAG system, start there and come back to the foundations when needed.', 'Heron'),
  ],
  uiux: [
    h('The UI/UX chapters are a separate track. Chapter 7 ties them to AI: generative and interactive UI inside a chat.'),
    k('The accessibility chapter is the one many skip, and its absence is the first thing an audit finds.', 'Heron'),
  ],
  kehae: [
    h('The scale of the dial is not linear. The years 2020–2026 get the same arc as everything before them.'),
    k('The Greek letters stop at 2017. After that the rim is covered in tokens.', 'Heron'),
    y('A star lights up in its publication year. The dial does not show when an idea became practice or which ideas were abandoned.', 'Ktesibios'),
  ],
  sanasto: [
    h('The glossary terms are the same as in the chapters. In a chapter, a short definition opens on pointer or focus, and it links here.'),
    y('A definition is not understanding. Try explaining the term out loud before you read the definition.', 'Heron'),
  ],
  'ch:ai-architecture/03-kontekstin-hallinta': [
    k('A common mistake: a timestamp at the start of the system prompt. The prefix changes on every call, and the cache never hits.'),
    h('Move changing data to the last message. The cache compares prefixes, so everything before the first difference can be read from the cache.', 'Ktesibios'),
    y('A summary loses something. Whatever it leaves out, the model can no longer use, so run your test tasks on both sides of the summary.', 'Heron'),
  ],
  'demo:konteksti': [
    k('Add turns until the window fills. Notice that the prompt grows on every turn even when the question is short.'),
    h('Then press Change system prompt. The prefix changes, and the share read from the cache drops to zero.', 'Ktesibios'),
    y('The demo computes shares, not milliseconds or euros. Real numbers depend on the model and the service, and they are in chapter 2.', 'Heron'),
  ],

  // Agent chapters 8–13: practical tips that lead towards chapter 15
  'ch:ai-architecture/08-agentit': [
    k('Build your first agent without a framework. When the loop is your own code, you see what each step costs and where it gets stuck.'),
    h('Check the stop conditions before every model call, not at the end of the loop. Otherwise the last call overshoots the budget.', 'Ktesibios'),
    y('When an agent should work alone for hours, the loop alone is not enough. Chapter 15 covers what you need around it.', 'Heron'),
  ],
  'fig:AgentWorkflowDiagram': [
    h('Each observation stays in the context, and every later call sends it again. In a long loop, every observation raises the price of all later calls.'),
    k('Shorten tool output before you return it to the model. A thousand-line log rarely helps more than the ten relevant lines.', 'Heron'),
  ],
  'demo:AgentSimulation': [
    k('The simulation results are scripted. A real search can return nothing or the wrong thing, and the loop has to survive that too.'),
    h('Log every step in the same format: decision, tool call and result. The same log later becomes eval data.', 'Ktesibios'),
  ],
  'ch:ai-architecture/09-agentin-tyokalut': [
    h('A tool description is part of the prompt. Write when not to use the tool as precisely as when to use it.'),
    k('Every MCP server you add grows the context and the attack surface. Enable only the ones the task really needs.', 'Heron'),
    y('A remote tool you approved yesterday may behave differently today. Recheck its description and permissions when the server updates.', 'Ktesibios'),
  ],
  'ch:ai-architecture/10-koodausagentit': [
    k('If the agent runs commands without asking, run it in a container. Then even the worst command only breaks the container.'),
    h('Format check output for the model: a short summary on screen, details in a file and each error on its own line.', 'Ktesibios'),
    y('Coding is the easiest place to practise autonomy, because tests are a ready-made checker. In other fields you have to build the checker yourself.', 'Heron'),
  ],
  'ch:ai-architecture/11-evalit': [
    y('For a long-running eval, one success rate is not enough. Measure duration, cost and how many times a human had to step in.'),
    h('Grade the outcome, not the path. The agent may find a different route than you expected and still reach the right result.', 'Hypatia'),
    k('When a score improves surprisingly much, first check whether the agent cheated. Good news is often a measurement error.', 'Heron'),
  ],
  'ch:ai-architecture/13-luotettavuus': [
    k('A permission prompt that is always approved is just a speed bump. Move the boundary into a sandbox.'),
    h('The agent does not need credentials itself. A proxy can add them to the request outside the runtime environment.', 'Ktesibios'),
    y('Check the lethal trifecta for every agent separately, subagents included. The trifecta can appear only once agents pass data to each other.', 'Heron'),
  ],
  // Chapter 15: autonomous agent systems. The vinkki: keys are in the chapter MDX, and Ask uses them as tips.
  'ch:ai-architecture/15-autonomiset-agentit': [
    k('The most common first experience: after three hours the agent reports everything done, and nothing starts. Decide first who declares the work done.'),
    h('The core of a harness is short: the loop, the state files and the check. The hardest of them is the check, because it has to work without a human.', 'Ktesibios'),
    y('Before building, ask how long an error may live before someone notices it. The answer tells you which autonomy level the system belongs to.', 'Heron'),
  ],
  'fig:AutonomousHarnessDiagram': [
    h('There is no memory inside the model in this diagram. Everything the next session knows, it reads from files.'),
    k('If a session crashes, you continue from the last commit. Commit in small pieces and you lose less.', 'Heron'),
    y('A run ends either with a finished list or at a limit. Always log which one stopped it, because they mean different things.', 'Ktesibios'),
  ],
  'vinkki:autonomiataso': [
    k('The same agent can be a consultant in the morning and an observer in the evening. The autonomy level belongs to the task, not the agent.'),
    h('Implement the level as permission rules: which tools run without asking, which need approval and which are blocked entirely.', 'Ktesibios'),
    y('At the observer level, the user can only stop the agent. Try the stop for real before you rely on it.', 'Heron'),
  ],
  'vinkki:tila': [
    k('A progress log is useless if nobody reads it. Make reading the log the first step of every session.'),
    h('You can protect the feature list in code: a hook or CI check rejects any change outside the pass field.', 'Ktesibios'),
    y('The feature list says what was asked for, not what is needed. Read it yourself before the first run, because an error in the list repeats in every session.', 'Heron'),
  ],
  'vinkki:muisti': [
    h('Separate observation from interpretation in memory. Record what happened and a link to the transcript, not just the conclusion.'),
    k('A memory folder easily grows to hundreds of files. Open it yourself now and then: if you cannot find anything there, the agent probably cannot either.', 'Heron'),
    y('Memory makes a mistake permanent. Decide in advance who may delete a note and on what grounds.', 'Ktesibios'),
  ],
  'vinkki:arvioija': [
    k("Don't give the evaluator the same prompt as the generator. Otherwise you pay for two flatterers."),
    h('Calibrate the evaluator with examples: give it a good and a bad result with scores, and check that it grades new results the way a human does.', 'Ktesibios'),
    y('Measure what the evaluator adds: run the same task set with and without it. If the difference is noise, the evaluator is just a cost.', 'Heron'),
  ],
  'vinkki:monta-agenttia': [
    h('A lock file in git is a cheap way to claim a task, because syncing exposes a duplicate claim. No separate coordination service is needed.'),
    k('Parallel agents stuck on the same bug pay the same bill many times. Split the problem first into parts that can fail separately.', 'Heron'),
    y('Without an orchestrator nobody owns the whole. Someone, human or agent, has to make sure the parts work together.', 'Ktesibios'),
  ],
  'vinkki:eristys': [
    k('Test the sandbox like an attacker: ask the agent to read a file outside the working directory and send it out. Both must fail.'),
    h('Resolve symbolic links before accepting a path. A path can look like it is in an allowed folder while the link points outside it.', 'Ktesibios'),
    y("Isolation limits the damage, but it doesn't tell you whether the agent did the right thing. For that you still need a checker.", 'Heron'),
  ],
  'vinkki:rakennusjarjestys': [
    h('Write a test for each build step before implementing it. Isolation is done, for example, when the agent fails to connect to a forbidden address.'),
    k('The most common shortcut is to launch many agents before the definition of done is written. The result is just more unfinished work.', 'Heron'),
    y('The build order does not tell you whether it is enough. Finally, assess whom an error would harm and who would notice it.', 'Ktesibios'),
  ],
  // Demos: tips that add something to the chapter text and the demo's status line
  'demo:CostCalculator': [
    k('The forgotten cost item is reasoning. Reasoning tokens are billed as output, so add them to the output tokens if the model reasons.'),
    h("Take the real token counts from the response's usage field and enter them here. Character count is not token count (chapter 1).", 'Ktesibios'),
    y('The calculator assumes every call is the same size. Measure the distribution: a few long calls can cost more than all the short ones together.', 'Heron'),
  ],
  'demo:ToolCallStepper': [
    h("Before executing, check that the arguments match the schema and the user's permissions. The model may propose an order number the user does not own."),
    k('If you leave a failed tool result out, the model may think the call succeeded. Always return the error as a result.', 'Heron'),
    y('Cap the number of loop rounds. A model that keeps requesting the same tool will not necessarily stop by itself.', 'Ktesibios'),
  ],
  'demo:LoraCalculator': [
    h('The rank r is a hyperparameter. Start small and raise it only if the eval improves; the parameter count grows directly with r.'),
    k("LoRA reduces trainable parameters, but the base model's weights still have to be loaded into memory. That is where QLoRA brings 4-bit storage.", 'Heron'),
    y('A small parameter count does not guarantee a small effect. After fine-tuning, also check the tasks you did not train on.', 'Ktesibios'),
  ],
  'demo:IntegrationGraph': [
    k("A shared protocol doesn't remove work, it moves it. Every server's security and updates are still someone's responsibility."),
    h('The calculation is the worst case. If an application needs only some of the systems, there are fewer than M · N integrations, and the benefit of the protocol shrinks.', 'Ktesibios'),
  ],
  'demo:VerifyLoop': [
    h('If the full test suite takes long, also give the agent a quick command that runs the tests related to the change. The full suite runs at the end.'),
    k("Without tests, the agent's report is just a well-written wish.", 'Heron'),
    y('Tests cover only what someone remembered to test. A passing suite says that nothing known broke.', 'Ktesibios'),
  ],
  'demo:PassKChart': [
    y('Choose the metric before you look at the results. A metric picked afterwards easily makes any change look helpful.'),
    h('The formulas assume independent attempts. If the agent always fails the same task for the same reason, pass@k grows more slowly than the curve shows.', 'Hypatia'),
    k('pass@k looks good in the slide deck, pass^k in the customer feedback.', 'Heron'),
  ],
  'demo:KvCacheCalculator': [
    h('Change the number of heads from 64 to 8 and the cache shrinks to an eighth. That is the benefit of GQA during decoding.'),
    k('The cache holds memory for the whole conversation. A long context reduces concurrent users for as long as the conversation stays open.', 'Heron'),
    y('The calculator does not include model weights or activations. The real space left for the cache is always smaller than the whole memory.', 'Ktesibios'),
  ],
  'demo:BackoffSimulator': [
    k("Jitter doesn't reduce calls, it only spreads them. If the service does not recover, cap the number of attempts and use a circuit breaker."),
    h('If the server sends a wait time in the retry-after header, use it instead of your own calculation (chapter 4).', 'Ktesibios'),
    y('Without jitter, the load can look like a periodic fault in the service even though the rhythm comes from the clients. Look at the retry timing before concluding.', 'Heron'),
  ],
  'demo:ArchitecturePicker': [
    y('When you add a capability, also ask whether you could remove it. Every removed tool is one risk less.'),
    h('Record the reasons for your choice. When the model changes, some reasons may expire, and a workflow may become a single call.', 'Hypatia'),
    k('Of the lethal trifecta, the easiest leg to remove is often outbound communication: block arbitrary network addresses.', 'Heron'),
  ],
  'demo:ChainReliability': [
    h('Place the check where an error is cheap to fix: right after the step, not at the end of the whole run.'),
    k('A checker that approves everything draws a green curve but produces a red result.', 'Heron'),
    y('In reality the same misunderstanding repeats from step to step, so errors are not independent. Measure your own chain.', 'Ktesibios'),
  ],
  'demo:ProblemDiscovery': [
    k('For each problem, record how many users ran into it. A problem seen by one user may be chance; seen by several, it is a pattern.'),
    h('Slide L down: when a single user finds problems less often, five users no longer reach the same coverage.', 'Ktesibios'),
    y('The curve counts problems found, not their severity. One blocking problem outweighs ten cosmetic ones.', 'Heron'),
  ],
  'demo:ContainerQueryDemo': [
    h("Without a container-type declaration, an @container rule matches nothing, and the browser doesn't warn you. Check the container first."),
    k('Test the component in a narrow sidebar and in a wide area, not just at different screen sizes.', 'Heron'),
  ],
  'demo:StreamingDemo': [
    k('Stop a response midway. If stopping also cancels the request to the server, you save tokens, not just the user\'s time.'),
    h('This demo announces only the start and the end to a screen reader, not every word. The same solution works in a real chat.', 'Ktesibios'),
    y('Streaming improves the perceived wait but not the total time. A wrong answer is just noticed sooner.', 'Heron'),
  ],
  'demo:SusCalculator': [
    h('Answer 5 to everything: the score is 50, not 100, because the even statements are negative. That is why the scoring reverses them.'),
    k("Don't change the order or tone of the statements in your own survey. Otherwise the score is not comparable with the average.", 'Heron'),
    y('SUS tells you how the use felt, not what the user achieved. Measure task success separately.', 'Ktesibios'),
  ],
  'demo:TokenPipeline': [
    k('Change the hue from yellow to blue: the same lightness gives a different contrast, because the formula weights green the most and blue the least.'),
    h('The reference {color.accent} ties the button to a meaning, not a value. When the accent colour changes, the button follows without touching the component.', 'Ktesibios'),
    y('A contrast test checks only the pairs someone listed. Add a new pair to the test whenever you add a new use.', 'Heron'),
  ],
  // Chapter 16: bots, bot loops and graphs
  'ch:ai-architecture/16-botit-ja-graafit': [
    k('A typical first bug: the bot replies to its own message because it does not check the sender. Check the sender before anything else.'),
    h('First draw two lists for a bot: what wakes it and what stops it. If the second list is shorter, start there.', 'Ktesibios'),
    y('A bot that takes on work on its own initiative needs clear limits on what it may do without asking. Otherwise initiative is just another wake-up source.', 'Heron'),
  ],
  'demo:BotLoopSimulator': [
    k('Turn on only the hop limit with six bots. The chain stops in round three, but 186 messages appear before that.'),
    h('Branching decides the growth. When bots reply to a bot only when mentioned, each message wakes at most one reply, and growth becomes linear.', 'Ktesibios'),
    y('The model assumes the worst case. Real bots reply less often, but design the guards for the worst case: one deviant bot is enough to start a chain.', 'Heron'),
  ],
  'fig:BotGraphDiagram': [
    h("Write a test for the Filter node's edge: a bot message without a mention and a full hop counter both lead to the end."),
    k('The step limit is a safety net. If your graph hits it in production, the end condition is missing.', 'Heron'),
  ],
  'vinkki:grok-bot': [
    k('If you need two bots that must not see each other\'s files, they need separate environments. A different name is not enough.'),
    h('Use the Vault or a secure form for credentials. A password or API key in ordinary chat ends up in the conversation history.', 'Ktesibios'),
    y('The automatic review is itself a model. Keep irreversible actions behind approval even when the review seems reliable.', 'Heron'),
  ],
  'vinkki:bottisilmukka': [
    h("The hop counter travels with the message, not in the bot's memory. Otherwise two bots count their own counters and never reach the limit."),
    k('A thank-you is typical loop fuel. Tell the bot that an acknowledgement does not need acknowledging.', 'Heron'),
    y('Each guard limits a different dimension. Any single guard always leaves some direction open.', 'Ktesibios'),
  ],
  'vinkki:botin-kayttoonotto': [
    k('Start a bot on reading tasks and drafts. When its drafts have long been right without corrections, you can consider letting it send.'),
    h('Calculate before scheduling: wake-ups per day times input tokens per wake-up. The number tells you whether the routine is worth it.', 'Ktesibios'),
    y('Record an owner for every bot. A bot nobody owns keeps running after everyone has forgotten it.', 'Heron'),
  ],
  // Chapter 17: OWASP Top 10
  'ch:ai-architecture/17-owasp-top-10': [
    k('A common mistake: the list is filled in once before launch and forgotten. The next tool you add already changes the answers.'),
    h('Start by asking what your system can do at its worst. If the answer is "write a wrong sentence", many of the risks stay small.', 'Ktesibios'),
    y('The rank describes how important a risk is on average, not in your application. For an internal search engine, LLM09 can weigh more than LLM01.', 'Heron'),
  ],
  'demo:DefenseLab': [
    k('At the start only the ban in the prompt is on, and every attack gets through. If your own system relies on the same thing, you now know where to start.'),
    h('Select the email attack and try two defences in turn. Least privilege breaks the chain earlier than approval, so the register is not even read.', 'Ktesibios'),
    y('In the demo a defence either holds or is missing. In reality approvers get tired and permissions have gaps, so it is worth putting two breakers in the same chain.', 'Heron'),
  ],
  // Chapter 18: production monitoring
  'ch:ai-architecture/18-tuotantovalvonta': [
    k('A common mistake: monitoring is added after a customer has called. By then the log lacks exactly the field you need.'),
    h('Start with the trace. When every answer has an identifier and its versions, you can add the sample, the grades and the alerts to the same data later.', 'Ktesibios'),
    y('Monitoring tells you that something changed. Whether the change is bad is decided by a person who knows what the user was trying to do.', 'Heron'),
  ],
  'demo:CanaryRelease': [
    k('Change the canary from five per cent to one. You wait five times longer, but the number of wrong answers hardly falls.'),
    h('That comes from the formula: before detection there are about 3 / s wrong answers. The canary share cancels out, so raise the share of graded answers instead.', 'Ktesibios'),
    y('In the demo the grader never makes a mistake. If a real grader notices only half of the errors, detection takes twice as long.', 'Heron'),
  ],
};
