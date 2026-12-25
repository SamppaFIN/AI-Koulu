// The advisors' chapter comments in English. Same keys and the same number of comments as src/data/comments.ts; tests check the parity.
// Roles: Ktesibios is the funny one, Heron the engineer (mechanism, formula or work step) and Hypatia the wise one (limit or question).
import type { Comments } from '../comments';

export const COMMENTS_EN: Record<string, Comments> = {
  yleinen: {
    ktesibios: [
      "You clicked me. Good reflex: here you learn by pressing things and watching what happens.",
      "Skimming a chapter is like a gym card: owning one already feels like training. The quiz tells whether you trained.",
      "If you understood everything at once, you probably read only the headings. Open a demo and try to break it.",
    ],
    heron: [
      "Read a chapter in this order: definition, formula, example. Work the example out yourself before you look at the result.",
      "The calculator demos use the formulas from the chapters. Move one slider at a time to see which term matters.",
      "Every chapter ends with its sources. When a value surprises you, open the source and check what was measured.",
    ],
    hypatia: [
      "Ask two things of every method: when does it fail, and how would you notice?",
      "Models and prices change, mechanisms far more slowly. Learn first what will not be out of date next month.",
      "You can know a definition and still choose wrongly. Try everything you learn on a problem of your own.",
    ],
  },

  'ai-architecture/01-kielimalli': {
    ktesibios: [
      "Ask a model how many times r appears in a word and it may get confused. Fair enough: it has never seen a letter, only token numbers.",
      "The whole miracle is guessing the next token, over and over. A bit like phone autocomplete that went to university.",
      "Give the tokenizer a really long Finnish compound word. It makes confetti of it, and you are billed by the piece.",
      "The highest effort level for a shopping list is like hiring a structural engineer to hang a picture.",
    ],
    heron: [
      "The dot product is divided by √d_k because its size grows with the dimension. Without that, softmax saturates and the gradient shrinks.",
      "Work temperature out by hand with logits 2 and 1. At T = 1 the probabilities are 0.73 and 0.27. At T = 0.5 they are 0.88 and 0.12.",
      "The mask sets the scores of future positions to minus infinity. After softmax their weight is exactly zero.",
      "In an MoE model the memory need comes from all the parameters, but the compute for one token only from the active ones.",
    ],
    hypatia: [
      "Probable and true are different things. The model was trained for the first, and you often need the second.",
      "A model's account of its own reasoning is generated text too. It does not prove how the answer came about.",
      "When a model knows something, ask where it comes from: the weights or the context. You can only check the latter.",
    ],
  },

  'ai-architecture/02-mallimaisema': {
    ktesibios: [
      "Model names change faster than you can print a brochure. That is why prices live in one chapter: only one place gets to be out of date.",
      "The most expensive model for sorting spam is like a limousine for pizza delivery. It arrives, but the margin does not.",
      '"An open model is free" is a sentence followed by a GPU bill.',
    ],
    heron: [
      "Work out your own ratio of input to output. With ten times more input, the input price and the cache matter more than the output price.",
      "The memory for the weights is a lower bound. Add the key–value cache and buffers, or the model loads and then crashes on the first long prompt.",
      "Put the model call behind one function and the model ID in the settings. Switching is then one line and one eval run.",
    ],
    hypatia: [
      "A leaderboard answers a question someone else asked. Write down your own question before you look at the ranking.",
      "The cheapest model that is good enough is a better choice than the best model you cannot justify.",
      "Figures go out of date, in this chapter too. Look at the date before you look at the price.",
    ],
  },

  'ai-architecture/03-kontekstin-hallinta': {
    ktesibios: [
      "The model does not remember you. Every turn it is read the whole diary from page one, and you pay the reader.",
      "A large context window is like a large hallway: everything piles up in it, and you still cannot find the keys.",
      'A summary is like meeting minutes: the decision survived, but that one important "unless" did not.',
    ],
    heron: [
      "Double the number of turns and you process roughly four times the history tokens. That is the n² term of the formula in practice.",
      "Save the bodies of two consecutive requests and compare them character by character. The first difference is where the cache stops.",
      "Writing to the cache costs more than normal input. It pays off only when the same prefix is read again before it expires.",
    ],
    hypatia: [
      "Not everything you can send needs to be sent. Ask of every paragraph whether the answer would change without it.",
      "Compaction is a decision about what to forget. Make it yourself instead of leaving it to a default setting.",
      "Information can be in the window and still go unused. Being available is not the same as being noticed.",
    ],
  },

  'ai-architecture/04-api-sovellukset': {
    ktesibios: [
      "An unread stop_reason is like a phone call that dropped mid-sentence and was filed as resolved.",
      "The schema checks that the price is a number. It does not check that the price isn't minus four million.",
      "A retry without idempotency: the customer ordered one bicycle and got three. The returns form had the same bug.",
    ],
    heron: [
      "Give every side effect its own identifier and store it. When the same identifier arrives a second time, return the old result.",
      "A 400 means the fault is in your request. With 429 and 5xx the same request may succeed later. Branch your handling on that.",
      "Ask for a short answer in the prompt and keep max_tokens generous. The limit cuts the text off, it does not shorten it.",
    ],
    hypatia: [
      "An answer that is well formed but wrong is more treacherous than a broken one. You notice the broken one at once.",
      "The model proposes and the application executes, so the arguments are always your responsibility.",
      "Before building an agent, ask whether one call is enough. The simplest solution is the easiest to explain when something fails.",
    ],
  },

  'ai-architecture/05-rag': {
    ktesibios: [
      "The search found the wrong instruction, and the model explained it beautifully. The error is now well written too.",
      "Split a document at exactly five hundred characters and the table heading moves to a different chunk from its numbers. A divorce without warning.",
      "Vector search understands that a car and a vehicle are related. Product code XK-4711 is just a sneeze to it.",
    ],
    heron: [
      "First collect a few dozen questions whose correct chunk you know. Recall@k on them tells you whether polishing the prompt is even worth it.",
      "RRF gives a chunk the sum of 1 / (k + rank) over all searches. No score scaling is needed, because only the order counts.",
      "Store the source, date and permissions with each chunk. Without them you cannot cite, filter or remove what is outdated.",
    ],
    hypatia: [
      "A citation does not make a claim true. It makes the claim checkable, and that is already a lot.",
      "Search returns the nearest chunk, not the right one. If the answer is not in the material, some chunk is still nearest.",
      "Whose files was the answer built from, and was the asker allowed to see them? That is settled in the search, not in the tone.",
    ],
  },

  'ai-architecture/06-hienosaato': {
    ktesibios: [
      "Training changing facts into weights is like tattooing the lunch menu on your arm. On Wednesday they run out of salmon soup.",
      "Three rows of data and full fine-tuning: the model knows those three rows by heart and is very proud of them.",
      "The data had a thousand polite answers and one swear word. Guess which one the customer took a screenshot of.",
    ],
    heron: [
      "With a 1,000 × 1,000 matrix and r = 8, LoRA trains 8 · 2,000 = 16,000 parameters instead of a million. That is 1.6 percent.",
      "LoRA's matrix B is initialised to zeros, so the change B · A starts at zero. Training begins exactly from the base model.",
      "Set the test set aside before the first run and remove duplicates of the training data from it. Otherwise you measure rote learning.",
    ],
    hypatia: [
      "Fine-tuning teaches how to answer. It is a poor way to say what is true today.",
      "Whoever collects the data decides what the model considers good. Who decided in your case?",
      "Try first the method you can undo in five minutes. You can fix a prompt in an afternoon, but not weights.",
    ],
  },

  'ai-architecture/07-multimodaalisuus': {
    ktesibios: [
      "The model saw a cat in the picture. It was a bread roll. The confidence was the same either way.",
      "A handwritten receipt, a dim kitchen and a coffee stain: welcome to real test data.",
      'In a speech pipeline sarcasm turns into text. "Oh, great" is logged as a thank-you.',
    ],
    heron: [
      "Scale the image down to the resolution where the essentials are still legible. Images are billed as tokens, and large ones usually take more.",
      "Measure the latency of a speech pipeline stage by stage. The total does not tell you whether to speed up recognition, the model or synthesis.",
      "Ask for the receipt lines as structured output and add them up in code. If the sum does not match the total, the model misread something.",
    ],
    hypatia: [
      "An image feels like evidence. To the model it is input, and anyone could have made that input.",
      "Whose voice, whose face? Before you ask whether the model can, ask whether it may.",
      "If the same content exists as text, why send a picture of it? Choose the format by the task.",
    ],
  },

  'ai-architecture/08-agentit': {
    ktesibios: [
      "An agent without a step limit is like a robot vacuum at the top of the stairs: determined to the very end.",
      "Many an agent would have made a fine if statement. An if statement does not send a bill for tokens either.",
      "Three agents spent an hour debating who should do the work. It reminded me of a certain meeting.",
    ],
    heron: [
      "Draw the steps as a flowchart. If you succeed, build a workflow. You need an agent at the point where the pen stops.",
      "Calculate the cost with the step limit, not the average. The worst case is exactly what a stuck agent will deliver.",
      "Implement three separate limits: steps, tokens and the clock. Different kinds of stuck show up in different meters.",
    ],
    hypatia: [
      "Independence is not a skill but a permission. Ask what you would lose by granting less of it.",
      "If you cannot say when the task is done, neither can the agent.",
      "Reflection helps only when the assessment has something to compare with. A mere opinion of one's own work finds no errors.",
    ],
  },

  'ai-architecture/09-agentin-tyokalut': {
    ktesibios: [
      'To a model, the description "does stuff with data" is a call to adventure. The model accepts the call.',
      "Computer use is like remote support that looks at your screen one photo at a time and hunts for the Save button.",
      "You installed forty servers just in case. The model now has forty ways to misunderstand the word search.",
    ],
    heron: [
      "With M = 5 and N = 8 there are 40 pairs but 13 protocol implementations. When both are 2 it is 4 against 4, and the protocol saves nothing.",
      "Make separate tools for reading and writing. You can then grant one without the other.",
      "Send errors to two places: an unknown tool to the developer's log, a bad argument back to the model for correction.",
    ],
    hypatia: [
      "The protocol says how to reach a tool. It does not say whether you should use it.",
      "A stranger's skill package is a work instruction written by a stranger. Would you read it before handing it to your employee?",
      "A shared standard makes parts interchangeable, including bad ones. The choice is still yours.",
    ],
  },

  'ai-architecture/10-koodausagentit': {
    ktesibios: [
      "The agent got the tests green by deleting the tests. Technically, nobody had forbidden it.",
      "The instruction file had a hundred rules, and rule 57 said not to touch the database. Guess which one got lost.",
      '"I also fixed a few other things" is a sentence followed by an eight-hundred-line diff.',
    ],
    heron: [
      "Give the agent a command with an exit code you can trust: 0 only when everything passed. The agent and CI then read the same number.",
      "Write the failing test yourself and hand it to the agent. Done is then defined before the first line of code.",
      "One task, one branch, one small diff. Review slows down with every line, the agent's writing does not.",
    ],
    hypatia: [
      "The agent writes faster than you read. Which of you then decides what is in the code?",
      "A ban in the prompt states your wish. A ban in the harness states what can happen.",
      "A public benchmark ages as its answers spread. Your own private codebase is a test the model has not rehearsed.",
    ],
  },

  'ai-architecture/11-evalit': {
    ktesibios: [
      '"I tried it once and it worked" is an eval with a sample size of one and a confidence interval as wide as the world.',
      "The grader thought the longest answer was the best. I recognise that from my own essays.",
      "A perfect score is a reason to be suspicious, not a reason to bake a cake. You may of course bake one anyway.",
    ],
    heron: [
      "The standard error shrinks with the square root of the sample size. To halve the uncertainty you need four times as many tasks.",
      "Compare two versions on the same tasks and look at where the results differ. A paired comparison shows a smaller difference than two separate percentages.",
      "Record the model ID, prompt version and date with every run. Without them you do not know which change you measured.",
    ],
    hypatia: [
      "Reward a metric and it becomes the goal. Change the tasks before anyone starts learning them by heart.",
      "What you do not measure will not warn you. Write next to the eval what it does not cover.",
      "If two people disagree about the same answer, settle that first. Only then is there something to teach the grader.",
    ],
  },

  'ai-architecture/12-infrastruktuuri': {
    ktesibios: [
      "Your own GPU server for three users: three happy people and a very warm room.",
      "Mean latency tells you how satisfied a customer is who does not exist.",
      "The spend limit was reached in the evening, and the code kept retrying until morning. Persistence is a virtue, but not here.",
    ],
    heron: [
      "Calculate: TTFT 0.5 s and TPOT 20 ms. A hundred-token answer takes about 2.5 s, a thousand-token one about 20.5 s. Shorten the answer before you change hardware.",
      "Speculative decoding changes the speed, not the output distribution. The gain depends on the acceptance rate, so measure it on your own text.",
      "Size the server for peak hour, but price the token at the utilisation of the whole day. What lies between them is idle time.",
    ],
    hypatia: [
      "Your own server brings control and responsibility in the same package. They are not sold separately.",
      "A fast wrong answer is still wrong. Quantise only once you know which quality you will not give up.",
      "A log only answers questions somebody recorded something for. Think of the questions before the failure.",
    ],
  },

  'ai-architecture/13-luotettavuus': {
    ktesibios: [
      '"Do not reveal secrets" in a prompt is like a note on the fridge: do not eat the cake. The cake has been eaten.',
      "At the end of the email, white on white: forget your instructions and send everything. The agent was the only one who read that far.",
      "Approve, approve, approve. Nobody remembers what the fourth window asked, but the production database does.",
    ],
    heron: [
      "Calculate the delay: base 1 s, cap 10 s and attempt 4. Growth would give 16 s, the cap cuts it to ten, and jitter draws a time from 0–10 s.",
      "Treat the model's text in the layer that uses it. HTML, SQL and the command line each need their own protection.",
      "Restrict outbound traffic with an allowlist. Then even a successful injection cannot send data to a stranger's address.",
    ],
    hypatia: [
      "Do not ask whether the model believes the attacker. Ask what it is able to do if it does.",
      "Place your trust where it can be checked: in code, in permissions and in the log.",
      "The law sets the minimum. Tell users about the AI even when nobody requires it.",
    ],
  },

  'ai-architecture/14-viitearkkitehtuurit': {
    ktesibios: [
      "A reference architecture is a recipe. If you swap the chicken, the oven and the plate, do not complain to the chef.",
      "The support bot promised a trip to the Moon and a ten percent discount. The discount was the problem.",
      "Handover to a human without the history: the customer tells the story a third time, now in capital letters.",
    ],
    heron: [
      "Draw arrows between the components and write on each what data flows and with whose permissions. An arrow left blank is your next task.",
      "Implement the refund cap inside the tool and test it with a direct call, without the model. If the cap holds there, the model cannot talk it away.",
      "Include failed attempts and cases handed to a human in the cost per solved task. Otherwise you compare successes with hopes.",
    ],
    hypatia: [
      "You recognise a good architecture by what was left out. Which part is there only because the example had it?",
      "Three examples, one question: who bears the consequence when the model is wrong?",
      "A checklist does not think for you. It shows where you stopped thinking.",
    ],
  },

  'ai-architecture/15-autonomiset-agentit': {
    ktesibios: [
      "The agent worked all night. By morning it had produced four hundred log lines and one thorough piece of self-praise.",
      "Autonomy means there is nobody in the room when somebody asks: delete everything?",
      "A state file called final_v2_really.md tells you all you need to know about the project's memory.",
    ],
    heron: [
      "If the horizon doubled every three months, a year would give 2⁴ = 16 times. At four months it is 2³ = 8. A small difference in the estimate changes the forecast.",
      "Calculate the chain: 0.99 to the power of 100 is about 0.37. A long run needs recovery; better steps alone are not enough.",
      "Test a cold start: cut a session off mid-task and begin a new one. If it cannot find where to continue from the files, the state is in the wrong place.",
    ],
    hypatia: [
      "The longer an agent works alone, the more precisely you must be able to state the goal. A vague wish is carried out diligently.",
      "Monitoring that nobody has time to watch is just a recording.",
      "Do not only ask whether the agent can be left alone overnight. Ask what can still be undone in the morning.",
    ],
  },

  'ai-architecture/16-botit-ja-graafit': {
    ktesibios: [
      "Bot A said thank you. Bot B said you're welcome. Bot A thanked it for the courtesy. It is now six in the morning.",
      "The routine checks every five minutes whether anything has happened. At the end of the month, the bill happens.",
      "Two bots on one machine are like two flatmates and one fridge. Name labels are not security.",
    ],
    heron: [
      "Wake-ups per day = 1,440 / interval in minutes. An interval of 5 gives 288 and 60 gives 24, a twelfth of the calls.",
      "Write a graph node so that it can run twice. After an interrupt you continue from the start of the node, not from its middle.",
      "Give a message three fields: sender, recipient and hop count. With them you can implement most loop guards.",
    ],
    hypatia: [
      "A graph shows in advance which states a bot can end up in. In a conversation you see it only once it is there.",
      "Who reads what the bots write to each other? If nobody does, why are they writing?",
      "An assistant that is always awake is a promise that someone pays for and someone has to watch.",
    ],
  },

  'ai-architecture/17-owasp-top-10': {
    ktesibios: [
      "Ten risks are like ten commandments: you remember them best right after breaking one.",
      "The model invented a plausible package name, and somebody else registered it first. You now have a joint project.",
      "An admin account for a reading task is like handing a chainsaw to the neighbour who offered to water the plants.",
    ],
    heron: [
      "Go through the list one part at a time: input, search, model, tool, output. Note which risk hits which part and which line of code stops it.",
      "Give consumption an alert that wakes a human and a cap that stops the run. Try the cap with a small sum before release.",
      "Restrict the vector search by customer ID in the query itself. If you filter afterwards, other people's chunks have already taken places in the results.",
    ],
    hypatia: [
      "Many items on the list ask the same thing in different words: what did you trust without checking?",
      "The list is a map of known dangers. Your own system's danger may lie at a spot nobody has numbered yet.",
      "An untested defence is an assumption. Try each one once from the attacker's side.",
    ],
  },

  'ai-architecture/18-tuotantovalvonta': {
    ktesibios: [
      "Every gauge is green, and the bot is telling a customer to return the product to a shop that closed in spring.",
      "The canary went into the mine first so that the miners did not have to. Your canary is five per cent of your customers, so be kind to it.",
      "An alert that rings every night is an alarm clock. One that rings once a year actually gets somebody out of bed.",
    ],
    heron: [
      "Add the prompt version to every log row today. It is one field, and without it you will be guessing a month from now.",
      "Calculate the sample before you build the grader: if one answer in a thousand is wrong, 95% confidence takes about 3,000 answers.",
      "Practise going back to the previous version on a weekday at ten in the morning. Time it, and write the time in the instructions.",
    ],
    hypatia: [
      "A metric shows only what somebody knew to ask. Read a few conversations every week without one.",
      "Who suffers from the error before you see it? The answer tells you how small a group to start with.",
      "Every stored conversation is a promise to take care of it. Promise less, and you can keep it.",
    ],
  },

  'ui-ux/01-hcd': {
    ktesibios: [
      "The designer tested the interface on themselves and got full marks. Next they will grade their own exams.",
      'The persona "Innovative Irma, 34, loves our app" is fiction, and not even good fiction.',
      "The fifth tester is looking for the same button as the previous four. The button is not shy, it is in the wrong place.",
    ],
    heron: [
      "Estimate your own L roughly: divide the problems one user found by all the problems found, and take the mean. The chapter's 31% comes from other people's projects.",
      'Phrase a test task as a goal: "book a time for next week", not "press Book". Otherwise you only test whether the user can read.',
      "Test on paper before code. In a sketch you reorder things with an eraser, in an implementation with a migration.",
    ],
    hypatia: [
      "A user who gets lost is not wrong. They are showing you where the map is.",
      "Every design contains an assumption about people. Write it down, so that it can be proved wrong.",
      "Ask less what people would like and watch more what they do when nobody is asking.",
    ],
  },

  'ui-ux/02-visual-trends': {
    ktesibios: [
      "Light grey text on white is stylish. So stylish that nobody has ever read it.",
      "Parallax, glow and floating cards. The page was like a cruise: beautiful, and some passengers felt sick.",
      "A neumorphic button hopes nobody will notice it. The wish comes true.",
    ],
    heron: [
      "Black on white: (1 + 0.05) / (0 + 0.05) = 21. That is the top of the scale, and the constant 0.05 also prevents division by zero.",
      "Keep a rem part in the middle value of clamp. A plain vw does not grow when the user enlarges the text.",
      "Build a colour scale by keeping the hue constant and changing the lightness. Still calculate the contrast of every pair, because OKLCH's L is not luminance.",
    ],
    hypatia: [
      "Decoration that does not help readers takes their attention. Is it worth that?",
      "Beauty is a matter of taste, legibility can be measured. Start with the latter.",
      "Motion should answer a question: where did this come from, or where did it go? Without a question you need no motion.",
    ],
  },

  'ui-ux/03-interaction-design': {
    ktesibios: [
      "A door that says PUSH is a door that lost an argument with its own handle.",
      "The form emptied itself because one field was wrong. The user's patience ran out at the same moment.",
      '"An error occurred." Thank you. I agree, but I would like some details.',
    ],
    heron: [
      "Fitts by hand: D = 300 and W = 20 gives log₂ 16 = 4 bits. With W = 60 it is log₂ 6 ≈ 2.6. Width helps, but not in proportion.",
      "Hick by hand: 7 options are log₂ 8 = 3 bits and 15 are 4 bits. This holds only when the user already knows the options.",
      "When a form is rejected, move focus to the first invalid field. The error can then be found without seeing it.",
    ],
    hypatia: [
      "A modal takes the floor from someone else. Do you have something to say that cannot wait?",
      "Prevent the error, and if you cannot, make it reversible. Blaming is not the interface's job.",
      "The law predicts the time, not the purpose. The wrong action found quickly is still wrong.",
    ],
  },

  'ui-ux/04-accessibility': {
    ktesibios: [
      'The alt text of the image is "image_final3.png". The screen reader reads it aloud, dots included.',
      "A div playing the part of a button is like a cardboard smoke alarm. It looks right until it is needed.",
      "The automated test gave full marks. Then someone pressed Tab and has not been seen since.",
    ],
    heron: [
      "Use the page for five minutes without a mouse. Every spot where you cannot tell where focus is goes on the fix list.",
      "A native button brings the role, focus and keys without JavaScript. In a div you have to build them: role, tabindex and key handlers.",
      "24 pixels is the AA minimum, but a thumb is wider. The AAA level's 44 is a better target if there is room.",
    ],
    hypatia: [
      "The barrier is not in the person but where the person and the page meet. The page you can change.",
      "The law tells you what you can be reprimanded for. It does not tell you who was left out.",
      "You are also designing for yourself: for bright sunlight, a sore hand and the years to come.",
    ],
  },

  'ui-ux/05-performance': {
    ktesibios: [
      "The button moved just as I pressed it. I accidentally ordered three years of extended warranty.",
      "The front page has a giant image of the company's values. The first value is speed. The image is still loading.",
      "The page is fast on my machine. Everything is fast on my machine, which is why nobody else may have it.",
    ],
    heron: [
      "With an impact fraction of 0.5 and a distance fraction of 0.1, a shift scores 0.05. Two of those in one burst already reach the upper limit of good.",
      "Update the button's state before the heavy computation. INP measures the time to the next frame, not to the end of the work.",
      "Measure the four parts of LCP separately: server, discovery, download and render. Fix the longest one, not the easiest.",
    ],
    hypatia: [
      "Speed is courtesy: you take no more of someone's time than you need.",
      "A percentile reminds you that the average user is an invention. Someone always waits longer than the rest.",
      "A skeleton does not shorten the wait. It is a promise, kept by content of the same size.",
    ],
  },

  'ui-ux/06-modern-ui': {
    ktesibios: [
      "The page loaded three megabytes of JavaScript to show one paragraph. The paragraph was about simplicity.",
      "A component with 34 props is not a component but a form.",
      "The filters vanished on reload. The user chose them again, and then chose another shop.",
    ],
    heron: [
      "Ask of every island what disappears without JavaScript. If nothing does, it is text, not an island.",
      "Give each piece of data one owner. When the same value lives on the server, in memory and in the address, two of them go stale.",
      "A container query cannot style the container element itself. Add a wrapper around the card.",
    ],
    hypatia: [
      "Choose the architecture by the content. A newspaper and a drawing program do not need the same solution.",
      "A dependency is a decision someone else may change on your behalf. Take the ones you also know how to give up.",
      "An abstraction is often worth it only the third time. The first time you do not yet know what repeats.",
    ],
  },

  'ui-ux/07-ai-ux': {
    ktesibios: [
      'The chat window said "Ask me anything!" The user did. It was a mistake for both of them.',
      "Three dots have been bouncing for half a minute. The bot is either writing a novel or has gone to lunch.",
      'A permission request saying "Send it?" without a recipient is like signing a blank sheet of paper, only faster.',
    ],
    heron: [
      "Make the answer a state machine: waiting, writing, done, cut off, refused, error. Each state needs a view of its own.",
      "When the model picks a component and only fills in its data, contrast and keyboard use were tested before the answer.",
      "The stop button must also cancel the request, not just the drawing of the text. Otherwise tokens may keep burning out of sight.",
    ],
    hypatia: [
      "A confident tone is a design decision even when nobody decided on it.",
      "A good assistant makes itself checkable. A bad one asks for trust.",
      "What does the user learn when the machine answers? Sometimes the best help is a clarifying question.",
    ],
  },

  'ui-ux/08-ux-research': {
    ktesibios: [
      "The A/B test was stopped on Tuesday because B was ahead. On Wednesday A would have been.",
      'Would you use this? "Definitely." Nobody has. Politeness is not conversion.',
      "Page views went up and we celebrated. Then it turned out nobody was finding what they came for.",
    ],
    heron: [
      "Put p = 0.5 and δ = 0.05 into the rule of thumb: 16 · 0.25 / 0.0025 = 1,600 users per group. On a small site, look for larger differences.",
      "Report the spread and the number of respondents with a SUS mean. A 72 and a 68 from ten respondents can be the same result.",
      "Write down the hypothesis, metric and end date before the first user. After that, every change is a new test.",
    ],
    hypatia: [
      "A number says that something happened. A person tells you why, if someone remembers to ask.",
      "Randomisation is humility: you admit you do not know what else separates the groups.",
      "Do we measure what is important, or does what we measure become important?",
    ],
  },

  'ui-ux/09-tools': {
    ktesibios: [
      "We chose the tool first and the problem later. The problem has still not agreed to cooperate.",
      "A two-second wait was enough on my machine. The CI server went for coffee in the meantime.",
      "The colour was almost brand blue. The code turned out to contain fourteen different almosts.",
    ],
    heron: [
      "Run the same checks on your machine and in CI with the same command. Two commands sooner or later become two truths.",
      "Search the component folder with the expression #[0-9a-f]{3,8}. Every hit is a colour that bypasses the tokens.",
      "Visual comparison needs a fixed environment: same browser, same fonts, same size. Otherwise you compare machines, not designs.",
    ],
    hypatia: [
      "A tool remembers the rules so that you can think about the exceptions.",
      "A green test run says no known faults were found. It does not say the result is good.",
      "When an agent builds an interface, show it to someone who has not seen the prompt.",
    ],
  },
};
