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
    bullets: ["Maps", "Recommendations", "Chatbots"],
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
      "Learn",
      "Reason",
      "Create",
      "Feel",
      "Common sense",
      "Adapt",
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
    onSlide: "Today we only have the first.",
    labels: ["Narrow (today)", "General (not yet)", "Super (theory)"],
    levels: [
      {
        name: "Narrow AI",
        detail: "Today — one job done well.",
        examples: "Translate, recommend, unlock with a face.",
      },
      {
        name: "General AI",
        detail: "Not yet — any job like a human.",
        examples: "Does not exist yet.",
      },
      {
        name: "Super AI",
        detail: "Theory — better than all humans.",
        examples: "Only in movies and theory.",
      },
    ],
    note: "ChatGPT is one example of AI, not all of AI.",
    familyTree: "AI → Machine Learning → Deep Learning → Generative AI",
    script: [
      "Narrow AI does one job well, like translating or recommending. General AI could do any job like a human. Super AI would be better than all humans. Everything that exists today is narrow. And ChatGPT is just one example of AI, not all of it.",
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
    title: "70 years, getting faster.",
    onSlide: "The gaps between big leaps keep shrinking.",
    labels: ["1950", "1997", "2016", "2022"],
    keyIdea: "The leaps are coming faster.",
    milestones: [
      { year: "1950", text: "The idea of machine intelligence begins." },
      { year: "1997", text: "A computer beats the world chess champion." },
      { year: "2016", text: "A computer beats a Go champion." },
      { year: "2022", text: "ChatGPT reaches everyone." },
    ],
    script: [
      "The idea began in 1950. AI got its name in 1956. In 1997 a computer beat the world chess champion. In 2016 one beat a Go champion. In 2022 ChatGPT reached everyone. Look at the gaps: about 41 years, then 19, then 6. The leaps are coming faster.",
    ],
    tip: "Confirm milestone dates before presenting.",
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
    bullets: ["Write", "Draw", "Code"],
    script: [
      "Creating used to feel completely human. Today AI can draft an email, make an image from a sentence, or write code. It's fast. But it still needs a person to ask and a person to check.",
    ],
  },
  {
    id: 9,
    member: 2,
    section: "AI is catching up",
    title: "Why it's speeding up.",
    onSlide: "Data, chips and better designs.",
    labels: ["Data", "Chips", "Designs"],
    keyIdea: "When all three improve together, progress jumps.",
    engines: [
      "Data: Huge amounts of text, images and video to learn from.",
      "Chips: Much faster computers train bigger models.",
      "Designs: Better ideas, like the one introduced in 2017.",
    ],
    script: [
      "Three things push AI forward. First, huge amounts of data to learn from. Second, much faster computer chips. Third, better designs, like the one introduced in 2017. When all three improve together, progress jumps.",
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
    onSlide: "Watch it guess the next word.",
    labels: ["Likely", "Less likely", "Unlikely"],
    example: 'Counting the r\'s in "strawberry" can trip some models.',
    bullets: ["Likely", "Less likely", "Unlikely"],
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
    onSlide: "Always verify.",
    labels: ["Made-up facts", "Bias", "Old knowledge"],
    rule: "Use AI to draft. Use your brain to verify.",
    failures: [
      { name: "Made-up facts", example: "Invents a book, quote or link that does not exist." },
      { name: "Bias", example: "Unfair training data can lead to unfair answers." },
      { name: "Old knowledge", example: "Misses recent events unless it uses a live tool." },
    ],
    script: [
      "AI can give a wrong answer in a very confident voice. It can invent facts, repeat unfairness from its data, and miss recent events, like today's weather in Lahore, unless it uses a live tool. For anything important, check a trusted source.",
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
    onSlide: "Drag to compare.",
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
    onSlide: "Can you tell which is AI?",
    labels: ["A", "B"],
    audienceQuestion: "Which one is AI?",
    bullets: [
      "AI learns from human-made work and recombines it.",
      "A human has a reason and a story behind what they make.",
      "AI is a powerful tool; meaning still comes from us.",
    ],
    script: [
      "Which of these two was made by AI? It can be hard to tell. AI learns from work humans made and recombines it. A human has a reason and a story behind what they make. So AI is a powerful creative tool, while the meaning still comes from us.",
    ],
    tip: "Prepare two image pairs beforehand and ask the audience to vote before revealing.",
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
