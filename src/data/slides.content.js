/**
 * Single source of truth for presentation copy.
 * Visual slides import from here — do not hardcode slide text in slide modules.
 *
 * Shape per slide (speaker-facing):
 * - title: headline (≤6 words, except slide 1)
 * - onSlide: the one line on screen
 * - labels: visual/demo tags (also mirrored into layout-specific fields)
 * - script: 20–40s spoken notes
 */

export const PRESENTATION = {
  title: "Will Machines Eventually Replace Human Intelligence?",
  totalSlides: 20,
  groupName: "Human × Machine",
  members: ["Member 1", "Member 2", "Member 3", "Member 4"],
  tagline: "Four members · Two sides · One answer",
  agenda: [
    "Frame the question",
    "AI is catching up",
    "What AI still lacks",
    "Reality check and verdict",
  ],
};

export const slides = [
  {
    id: 1,
    member: 1,
    section: "Frame the question",
    title: "Will Machines Eventually Replace Human Intelligence?",
    subtitle: "Friend, rival or partner?",
    onSlide: ["Will Machines Eventually Replace Human Intelligence?", "Friend, rival or partner?"],
    labels: ["Four members", "Two sides", "One answer"],
    agenda: PRESENTATION.agenda,
    tagline: PRESENTATION.tagline,
    bullets: [],
    script: [
      "Good morning. Our topic is a simple question with a big answer: will machines eventually replace human intelligence? We'll look at both sides, and at the end we'll give you our verdict.",
    ],
    tip: "Pause after the title, then look at the audience before speaking.",
    image: "hero",
  },
  {
    id: 2,
    member: 1,
    section: "Frame the question",
    title: "AI is already in your day.",
    onSlide: "So will it one day replace us?",
    labels: ["Maps", "Recommendations", "Chatbots"],
    lead: "You already meet it here:",
    bullets: ["Maps predict traffic to suggest a faster route.", "Recommendations pick videos you may like.", "Chatbots answer questions and draft text."],
    script: [
      "Raise your hand if you used AI this week. Most of us did. It picks the videos we watch, finds the fastest road, and filters our spam. So this question is not far away. It's already here.",
    ],
    tip: 'Ask for a show of hands, then use it: "Nearly everyone — so this affects all of us."',
  },
  {
    id: 3,
    member: 1,
    section: "Frame the question",
    title: "What is intelligence?",
    onSlide: "More than being good at tests.",
    labels: ["Learn", "Reason", "Create", "Feel", "Common sense", "Adapt"],
    keyIdea: "Only some of these are about calculation.",
    bullets: [
      "Learn: Pick up a new word and use it later.",
      "Reason: Work through a problem step by step.",
      "Create: Invent a story or design.",
      "Feel: Notice your own sadness or someone else’s.",
      "Common sense: Expect a glass to break if it falls.",
      "Adapt: Find a new route when a road closes.",
    ],
    script: [
      "To ask if machines can replace human intelligence, we first need to know what it is. It means learning, reasoning, creating, feeling, using common sense, and adapting to new situations. Notice that only some of these are about calculation.",
    ],
  },
  {
    id: 4,
    member: 1,
    section: "Frame the question",
    title: "Three levels of AI.",
    onSlide: "AI is software that can do tasks like recognizing faces or answering questions.",
    labels: ["Narrow (today)", "General (not yet)", "Super (theory)"],
    levels: [
      {
        name: "Narrow AI",
        detail: "Handles specific tasks, even when it can do several.",
        examples: "Examples: phone face unlock, video recommendations, and ChatGPT.",
      },
      {
        name: "General AI",
        detail: "Could learn and handle new tasks as broadly as a person.",
        examples: "Hypothetical. There is no agreed example today.",
      },
      {
        name: "Super AI",
        detail: "Would outperform people across most thinking tasks.",
        examples: "Hypothetical. Beating someone at chess alone would not qualify.",
      },
    ],
    capability: [
      { label: "Narrow", status: "Exists today" },
      { label: "General", status: "Hypothetical" },
      { label: "Super", status: "Hypothetical" },
    ],
    note: "Generative AI describes what a tool does. It creates things like text or images.",
    script: [
      "AI is software that handles tasks such as recognizing faces or answering questions. Narrow AI handles specific tasks. ChatGPT can translate and draft text, but that alone does not make it general AI. General AI would handle new tasks as broadly as people do. Super AI would outperform people across most thinking tasks. Generative AI describes tools that create outputs, such as text or images.",
    ],
  },
  {
    id: 5,
    member: 1,
    section: "Frame the question",
    title: "AI learns patterns, then predicts.",
    onSlide: "Watch it learn.",
    labels: ["Question", "Pieces", "Pattern", "Answer"],
    flow: ["Question", "Pieces", "Pattern", "Answer"],
    example: "10, 20, 30, 40… → 50",
    glossary: [
      { term: "Token", def: "A small piece of text turned into a number." },
      { term: "LLM", def: "An AI trained to predict the next piece of text." },
      { term: "Transformer", def: "The design that looks at all the words together." },
    ],
    script: [
      "If I say 10, 20, 30, 40, you guess 50 because you see the pattern. AI does the same, just on a huge scale. It breaks your question into small pieces, turns them into numbers, finds patterns, and predicts the next piece, one at a time. Remember the word 'predict'.",
    ],
    handoff: "So AI predicts. Let's see how far prediction has taken it.",
  },
  {
    id: 6,
    member: 2,
    section: "AI is catching up",
    title: "From Turing to ChatGPT.",
    onSlide: "How AI went from a research question to a tool anyone could try.",
    labels: ["1950", "1956", "1997", "2016", "2017", "2022"],
    keyIdea: "Winning at games showed strength on specific tasks. Chatbots brought AI into everyday use.",
    milestones: [
      { year: "1950", title: "Turing’s imitation game", text: "Could a machine hold a text conversation well enough to pass for human?" },
      { year: "1956", title: "AI becomes a field", text: "Researchers meet at Dartmouth to study artificial intelligence." },
      { year: "1997", title: "Deep Blue wins at chess", text: "IBM’s computer beats world chess champion Garry Kasparov." },
      { year: "2016", title: "AlphaGo wins at Go", text: "Google DeepMind’s system beats champion Lee Sedol." },
      { year: "2017", title: "The Transformer", text: "A new design helps language models work with the context around words." },
      { year: "2022", title: "ChatGPT goes public", text: "People can try an AI chatbot through a simple conversation." },
    ],
    script: [
      "Alan Turing proposed a text-based imitation game in 1950. Researchers met at Dartmouth in 1956. Deep Blue beat Garry Kasparov in chess in 1997. AlphaGo beat Lee Sedol in Go in 2016. The Transformer arrived in 2017 and helped later language models use context. ChatGPT opened to the public in 2022.",
    ],
  },
  {
    id: 7,
    member: 2,
    section: "AI is catching up",
    title: "Already better at some tasks.",
    onSlide: "Chess, Go, proteins, translation.",
    labels: ["Games", "Science", "Language"],
    bullets: [
      "Games: Beats world champions at chess and Go.",
      "Science: Predicts protein shapes to help medicine.",
      "Language: Translates languages instantly.",
    ],
    script: [
      "In narrow tasks, AI is already better than us. It beats world champions, predicts the shapes of proteins to help medicine, and translates languages instantly. The work on proteins even shared a Nobel Prize in 2024. For specific jobs, the answer is already yes.",
    ],
    tip: "Confirm the Nobel Prize detail before presenting.",
  },
  {
    id: 8,
    member: 2,
    section: "AI is catching up",
    title: "AI can now create.",
    onSlide: "Text, images and code from one sentence.",
    labels: ["Write", "Draw", "Code"],
    bullets: ["Write: Draft an email from a few notes.", "Draw: Turn a description into a picture.", "Code: Suggest a fix for a broken program."],
    script: [
      "Creating used to feel completely human. Today AI can draft an email, make an image from a sentence, or write code. It's fast. But it still needs a person to ask and a person to check.",
    ],
  },
  {
    id: 9,
    member: 2,
    section: "AI is catching up",
    title: "Why AI improved so quickly.",
    onSlide: "Consider a chatbot learning to answer questions.",
    labels: ["Data", "Chips", "Designs"],
    keyIdea: "More examples, faster training, and better use of context work together.",
    engines: [
      "More examples: Books, articles, and conversations give it more language patterns to learn.",
      "Faster chips: Computers can process more examples in the same time.",
      "Better designs: Transformers use nearby words to tell a river bank from a bank that holds money.",
    ],
    script: [
      "A chatbot learns language patterns from many examples. Faster chips let it train on more examples in the same time. Better designs use context: river bank and savings bank share a word but mean different things. Each change helps, and together they make more useful chatbots possible.",
    ],
  },
  {
    id: 10,
    member: 2,
    section: "AI is catching up",
    title: "When will human-level AI arrive?",
    onSlide: "Experts disagree by decades.",
    labels: ["2030", "2047", "2100"],
    source: "AI Impacts expert survey (2022–2023).",
    bullets: [
      "2030 — early guesses some people hope for",
      "2047 — 50% chance in one large expert forecast",
      "2100 — late end of other long-range ranges",
    ],
    script: [
      "Here is why the word 'eventually' matters. In a survey of 2,778 AI researchers, the combined forecast gave a 50% chance of human-level machine intelligence by 2047. That's a coin flip, not a promise. Another analysis puts full automation of work between 2048 and 2103. So the honest answer is that nobody knows.",
    ],
    handoff: "That's the case for yes. But is today's AI close to a human mind?",
  },
  {
    id: 11,
    member: 3,
    section: "What AI still lacks",
    title: "AI predicts. It doesn't know.",
    onSlide: "A language model predicts what piece of text comes next.",
    labels: ["Likely", "Less likely", "Unlikely"],
    example: 'Counting the r\'s in "strawberry" can trip some models.',
    bullets: ["“I drink a glass of…” might end with “water.”", "“Juice” also fits. “Shoes” is much less likely.", "A likely answer still needs a fact check."],
    script: [
      "A calculator computes 2 plus 2. An AI model predicts that '4' is the most likely next piece. Usually the answers match, but the method is different. Ask some models to count the r's in 'strawberry' and they can fail, because they predict pieces of words instead of counting letters. Sounding right is not the same as understanding.",
    ],
    tip: "If possible, try the strawberry question live. If it answers correctly, say so honestly.",
  },
  {
    id: 12,
    member: 3,
    section: "What AI still lacks",
    title: "Confident, but sometimes wrong.",
    onSlide: "An answer can sound sure and still be wrong.",
    labels: ["Made-up facts", "Bias", "Old knowledge"],
    rule: "Before you use an answer, check it against a trusted source.",
    failures: [
      { name: "Made-up facts", example: "It gives you a convincing quote from a book that doesn’t exist." },
      { name: "Unfair answers (bias)", example: "It may copy stereotypes it saw in its training examples." },
      { name: "Out-of-date answers", example: "It may miss a changed exam date unless it checks the latest notice." },
    ],
    script: [
      "A chatbot can invent a quote, repeat a stereotype from its training examples, or miss a new exam date. For the quote, find the original book. For the date, read the school’s latest notice.",
    ],
  },
  {
    id: 13,
    member: 3,
    section: "What AI still lacks",
    title: "What only humans have.",
    onSlide: "Feelings, awareness, responsibility, lived experience.",
    labels: ["Feel", "Aware", "Responsible"],
    careful: 'Say "no evidence that today\'s AI is conscious", not "AI can never be conscious".',
    strengths: [
      { name: "Feel", example: "We feel joy, fear and love. AI can only imitate the words." },
      { name: "Aware", example: "No evidence today's AI is aware of itself." },
      { name: "Responsible", example: "People are accountable. A program cannot be blamed." },
    ],
    script: [
      "AI can write 'I'm sorry for your loss', but it doesn't feel sorrow. A friend beside you does. People also take responsibility for decisions and learn from real life. We have no evidence that today's AI is aware or feels anything, though scientists still debate the future.",
    ],
  },
  {
    id: 14,
    member: 3,
    section: "What AI still lacks",
    title: "Smart at different things.",
    onSlide: "Compare where people and machines each have strengths.",
    labels: ["Machine", "Human"],
    keyIdea: "Who is smarter depends on the task.",
    machine: ["Speed", "Memory", "Scale"],
    human: ["Common sense", "Empathy", "Few examples"],
    scorecard: [
      { skill: "Speed and scale", winner: "machine" },
      { skill: "Memory", winner: "machine" },
      { skill: "Common sense", winner: "human" },
      { skill: "Empathy", winner: "human" },
      { skill: "Learning from a few examples", winner: "human" },
    ],
    script: [
      "A calculator beats every human at arithmetic, yet nobody says calculators replaced mathematicians. AI is stronger, but the idea is the same. Machines win on speed, memory and scale. Humans win on common sense, empathy and learning from a few examples. The question is who is smarter at what.",
    ],
  },
  {
    id: 15,
    member: 3,
    section: "What AI still lacks",
    title: "Created or remixed?",
    onSlide: "Both samples are illustrations for a discussion.",
    labels: ["A", "B"],
    audienceQuestion: "Could you tell how either image was made just by looking?",
    bullets: [
      "AI learns from human-made work and recombines it.",
      "A human has a reason and a story behind what they make.",
      "AI is a powerful tool; meaning still comes from us.",
    ],
    script: [
      "These illustrations are discussion samples. Ask the audience what clues they would use to tell how an image was made. Appearance alone can be misleading. AI learns patterns from examples, while people can explain the choices and intentions behind their work.",
    ],
    tip: "Ask for a show of hands, then advance to the discussion points.",
    handoff: "So AI isn't a human mind. But what does it mean for jobs?",
  },
  {
    id: 16,
    member: 4,
    section: "Reality check and verdict",
    title: "Jobs change more than they vanish.",
    onSlide: "170M new, 92M lost, +78M net by 2030.",
    labels: ["New", "Lost", "Net"],
    source: "WEF Future of Jobs Report 2025",
    stats: [
      { value: "170M", label: "New" },
      { value: "92M", label: "Lost" },
      { value: "+78M", label: "Net" },
    ],
    atRisk: ["Data entry clerks", "Bank tellers", "Telemarketers"],
    growing: ["AI specialists", "Software developers", "Delivery drivers"],
    advice: "Keep learning.",
    script: [
      "The World Economic Forum expects 170 million new jobs and 92 million lost by 2030, a net gain of 78 million. Roles like data entry clerks, bank tellers and telemarketers are at risk. About 39% of skills will change within five years. So the safest move is to keep learning.",
    ],
  },
  {
    id: 17,
    member: 4,
    section: "Reality check and verdict",
    title: "Real risks, real responsibility.",
    onSlide: "Bias, fakes, privacy, over-reliance.",
    labels: ["Bias", "Fakes", "Privacy"],
    risks: [
      { name: "Bias", detail: "Unfair data leads to unfair results." },
      { name: "Fakes", detail: "Fake video or audio that looks real." },
      { name: "Privacy", detail: "What you type may be stored." },
      { name: "Over-reliance", detail: "If AI does all the thinking, skills weaken." },
    ],
    habits: ["Check sources", "Protect private data", "Say when you used AI"],
    script: [
      "The biggest risks aren't robots from movies. They are everyday problems: unfair decisions from biased data, fake videos and voices, private data shared carelessly, and people letting AI do all the thinking. We can reduce them with rules and good habits.",
    ],
  },
  {
    id: 18,
    member: 4,
    section: "Reality check and verdict",
    title: "AI in Pakistan.",
    onSlide: "A national plan and a chance for students.",
    labels: ["1 million trained", "50,000 projects", "7–12% GDP"],
    goal: "1 million trained · 50,000 projects · 7–12% GDP by 2030",
    source: "Pakistan MoITT, National AI Policy 2025 (confirm official PDF).",
    bullets: [
      "1 million AI professionals trained",
      "50,000 AI-enabled civic projects",
      "7–12% GDP boost aimed by 2030",
    ],
    script: [
      "Pakistan's National AI Policy 2025 aims to train 1 million AI professionals and launch 50,000 AI-enabled civic projects. It also aims for a 7 to 12% boost to GDP by 2030. For students like us, skills in AI, software and freelancing can open real doors.",
    ],
    tip: "Confirm the figures in the official policy document — outlets differ slightly.",
  },
  {
    id: 19,
    member: 4,
    section: "Reality check and verdict",
    title: "Better together.",
    onSlide: "AI drafts. Humans decide.",
    labels: ["Doctor", "Developer", "Student"],
    keyIdea: "Augmentation means AI makes people more capable.",
    human: ["Judgment", "Empathy", "Ethics"],
    ai: ["Speed", "Scale", "Patterns"],
    pairings: [
      "Doctor: AI flags a scan; the doctor decides.",
      "Developer: AI drafts code; the developer reviews.",
      "Student: AI explains; the student thinks it through.",
    ],
    rule: "AI drafts. Humans decide.",
    script: [
      "The strongest team is human plus machine. A doctor uses AI to flag a scan, then decides. A developer lets AI draft code, then reviews it. A student lets AI explain, then thinks it through. The real risk is not AI. It's not learning to use it well.",
    ],
  },
  {
    id: 20,
    member: 4,
    section: "Reality check and verdict",
    title: "Our verdict.",
    onSlide: "Tasks: yes. Whole minds: not yet.",
    labels: ["Learn AI tools", "Build human skills", "Verify"],
    advice: "Learn to work with AI.",
    closing: "Thank you. We're happy to take questions.",
    recap: [
      "Tasks: yes — already happening.",
      "Whole minds: not yet — and maybe never.",
      "What we control: how well we work with AI.",
    ],
    actions: ["Learn AI tools", "Build human skills", "Verify"],
    script: [
      "So, will machines eventually replace human intelligence? They will keep replacing tasks. Replacing the whole of human intelligence has not happened, and nobody knows if it ever will. What we control is how well we learn to work with AI. Thank you. We're happy to take questions.",
    ],
    tip: 'End with a pause and eye contact, then "Thank you." Agree Q&A roles beforehand.',
    image: "hero",
  },
];

export const glossary = [
  { term: "Token", def: "A small piece of text turned into a number." },
  { term: "LLM", def: "An AI trained on huge amounts of text to predict the next piece." },
  { term: "Transformer", def: "The design behind modern AI that looks at all the words together." },
  { term: "Hallucination", def: "When AI invents something that sounds true." },
  { term: "AGI", def: "AI that can do any task like a human. It doesn't exist yet." },
  { term: "Bias", def: "Unfair results because the training data was unfair." },
];

export const qa = [
  {
    q: "Will AI take my job?",
    a: "It will change many jobs. People who learn to use AI will be safest.",
  },
  {
    q: "Is ChatGPT conscious?",
    a: "No evidence says so. It predicts text from patterns.",
  },
  {
    q: "Why does AI make mistakes?",
    a: "It predicts likely answers instead of checking facts.",
  },
  {
    q: "Can AI be creative?",
    a: "It makes new combinations quickly, but the intent and meaning come from people.",
  },
  {
    q: "Should I trust AI for homework?",
    a: "Use it to learn and draft, then verify and write in your own words.",
  },
  {
    q: "When will AGI arrive?",
    a: "Experts disagree by decades, so nobody can say for sure.",
  },
];

export function getSlide(id) {
  return slides.find((slide) => slide.id === id) ?? null;
}
