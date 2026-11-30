// The AI time dial in English: ring names and concept texts by id. Years, rings and sources are in src/data/aikakehae.ts.
export const RINGS_EN = ['Models', 'Knowledge and context', 'Agents and tools', 'Production and trust'] as const;

export const CONCEPTS_EN: Record<string, { title: string; text: string }> = {
  turing: { title: 'Turing test', text: 'Alan Turing asked whether a machine can think and proposed the imitation game now called the Turing test.' },
  perc: { title: 'Perceptron', text: "Frank Rosenblatt's learning neuron adjusts its weights from examples." },
  backprop: { title: 'Backpropagation', text: 'A multilayer network learns when the error gradient is passed backwards layer by layer.' },
  alexnet: { title: 'Deep learning breakthrough', text: 'A convolutional network trained on graphics cards won the ImageNet competition by a clear margin.' },
  transformer: { title: 'Transformer', text: 'The attention mechanism replaced recurrence. Most current language models use the decoder part of the architecture.' },
  gpt3: { title: 'GPT-3 and scaling', text: 'A 175-billion-parameter model learned tasks from examples in the prompt alone.' },
  rlhf: { title: 'Human feedback (RLHF)', text: 'Answers from a 1.3-billion-parameter model tuned with human feedback were preferred over those of the 175-billion GPT-3.' },
  chatgpt: { title: 'ChatGPT', text: 'A conversational interface brought language models to the general public.' },
  reasoning: { title: 'Reasoning models', text: 'The model produces reasoning before answering, and computation shifts from training to answer time.' },
  adaptive: { title: 'Adaptive reasoning and effort', text: 'The model decides itself how much to reason, and the developer sets the depth with the effort level.' },
  w2v: { title: 'Word embeddings', text: 'Words are turned into vectors in which words with similar meanings are close to each other.' },
  rag: { title: 'RAG', text: 'The model retrieves information from an external source before it answers.' },
  clip: { title: 'Image and text (CLIP)', text: 'Images and text in the same embedding space, so an image can be searched with words.' },
  lora: { title: 'LoRA', text: "Fine-tuning with small low-rank extra matrices instead of the full model's weights." },
  cache: { title: 'Prompt caching', text: 'A repeated prompt prefix is processed once and then read from the cache.' },
  compact: { title: 'Compaction', text: 'A long conversation is summarised so that work continues when the context window fills up.' },
  cot: { title: 'Chain of thought', text: 'When the model writes out the intermediate steps, multi-step reasoning improves.' },
  react: { title: 'ReAct', text: 'Reasoning and acting alternate: think, use a tool and observe the result.' },
  auto: { title: 'Autonomous agents', text: 'Experiments in which the model sets itself subgoals in a loop, such as AutoGPT.' },
  tools: { title: 'Tool calls', text: 'The model returns a structured call that the application executes, returning the result to the model.' },
  cu: { title: 'Computer use', text: 'The model uses a computer through screenshots, the mouse and the keyboard.' },
  mcp: { title: 'MCP', text: 'An open protocol for connecting tools and data sources to models in one way.' },
  coding: { title: 'Coding agents', text: 'The agent reads the repo, runs commands, edits code and checks its work with tests, for example Claude Code and Codex.' },
  skills: { title: 'Agent Skills', text: 'Instructions, scripts and resources are packaged as skills that the agent loads only when needed.' },
  inject: { title: 'Prompt injection', text: 'An instruction hidden in the input hijacks the model. For agents it is a central security risk.' },
  vllm: { title: 'Efficient inference', text: 'PagedAttention manages key–value cache memory like operating system paging (vLLM).' },
  swe: { title: 'Agent evals', text: 'The agent is measured on real GitHub issues: does it fix the bug so that the tests pass (SWE-bench).' },
  euai: { title: 'EU AI Act', text: 'Risk-based regulation entered into force, and its obligations apply in stages.' },
};

// Lähde englanniksi: "ym." → "et al.", "ja" → "and", säädöksen nimi
export const sourceEn = (s: string) => s.replace(/ ym\./g, ' et al.').replace(/ ja /g, ' and ').replace(/^Asetus \(EU\)/, 'Regulation (EU)');
