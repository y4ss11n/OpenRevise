import type { RevisionBlock } from '../../../types/study';

export const ENGLISH_ENRICHMENT: Record<string, RevisionBlock[]> = {
  // === FIRST LANGUAGE ENGLISH (0500 / 4EA1) ===
  eng_1_1: [
    {
      heading: 'Summary Writing 4-Step Method (Paper 1 Q1f)',
      summary: 'High-scoring summaries combine concise own-words paraphrasing with dense content coverage — never copy sentences or include opinions.',
      points: [
        'Step 1 (Annotate): underline ONLY points that directly answer the prompt (ignore anecdotes, statistics unless essential, and background history). Aim for 10–15 distinct content points.',
        'Step 2 (Group): merge similar ideas into logical clusters so your summary flows smoothly instead of listing choppy notes.',
        'Step 3 (Paraphrase): swap verbs and adjectives into your own concise phrasing (keep technical nouns like “glacier” or “microplastics” unchanged!).',
        'Step 4 (Trim): stay strictly within the word limit (e.g. 120 words). Cut fillers like “The writer states that…”, “Furthermore, it is clear that…”.',
      ],
    },
    {
      heading: 'Explicit vs Implicit Meaning Examples',
      summary: 'Reading Paper 1 separates literal facts from reading between the lines.',
      points: [
        'Explicit: “Her hands shook as she slipped the unread letter into her coat.” → Fact: she put the letter away without reading it.',
        'Implicit: suggests she is anxious, fearful, or dreading bad news inside the letter.',
      ],
      examinerTip: 'Never add personal opinions or extra knowledge from outside the passage in a summary task — you only earn content marks for ideas directly supported by the text.',
    },
  ],
  eng_1_2: [
    {
      heading: 'Vocabulary-in-Context Answer Formula (Paper 1 Q2)',
      summary: 'Prove you understand the word’s exact nuance inside the sentence — never repeat the word itself in your definition.',
      points: [
        'Replace test: mentally swap your synonym into the original sentence — does it keep the exact same tone, intensity, and part of speech?',
        'Look for connotation clues: “shuffling” implies tired/reluctant movement, NOT just “walking”; “relentless” implies unstoppable/cruel persistence, NOT just “strong”.',
        'For “explain using your own words” questions, paraphrase BOTH the key adjective/verb AND the noun image.',
      ],
    },
    {
      heading: 'Detecting Writer’s Attitude & Tone Shifts',
      summary: 'Identify exact tone words beyond vague labels like “happy” or “sad”.',
      points: [
        'Upgrade tone vocabulary: sceptical, reverent, sardonic, nostalgic, incredulous, dismissive, apprehensive, triumphant.',
        'Watch turning-point markers (“Yet…”, “Beneath the glossy surface…”, “Even so…”) — examiners love asking how tone shifts from start to end.',
      ],
    },
  ],
  eng_2_1: [
    {
      heading: 'Annotated Writer’s Effect Paragraph Model (Paper 1 Q2d)',
      summary: 'Use a tight Quote → Literal Meaning → Connotation → Effect-on-Reader ladder for every single image.',
      points: [
        'Step 1 (Pick vivid imagery): choose 3 rich, specific phrases per paragraph (avoid plain factual sentences).',
        'Step 2 (Literal meaning): briefly establish what the word literally describes (e.g. “choking” refers to suffocation).',
        'Step 3 (Zoom & effect): explain the emotional/sensory impression created — e.g. “The verb ‘choking’ personifies the fog as hostile and suffocating, trapping the narrator in panic and making the streets feel actively dangerous.”',
        'Step 4 (Cover both paragraphs equally): 3 well-developed images in Paragraph A + 3 in Paragraph B beats 8 shallow mentions.',
      ],
      examinerTip: 'Banned generic filler: never write “this makes the reader want to read on” or “this paints a picture in the reader’s head” — state the EXACT picture, feeling, or atmosphere!',
    },
  ],
  eng_2_2: [
    {
      heading: 'Sentence Structure, Pacing & Rhetorical Craft',
      summary: 'Writers control speed and tension through sentence length, punctuation, and repetition — always link form to meaning.',
      comparison: {
        headers: ['Technique', 'Structural Effect', 'When to Use / Analyse'],
        rows: [
          ['Short / minor sentence', 'Abrupt pause, shock, panic, urgency', 'Climax or sudden discovery'],
          ['Listing / tricolon', 'Overwhelming scale, build-up, rhythm', 'Describing chaos or persuasion'],
          ['Long multi-clause sentence', 'Lingering calm, breathless rush, reflection', 'Setting scenes or internal thought'],
          ['Anaphora / repetition', 'Hammering emphasis, obsession, unity', 'Speeches & persuasive endings'],
        ],
      },
      points: [
        'Rhetorical devices for speeches/articles: direct address (“you”), inclusive pronouns (“we”), rhetorical questions, statistics, counter-argument + rebuttal, and emotive verbs.',
      ],
    },
  ],
  eng_3_1: [
    {
      heading: 'VARP & Text Format Checklist (Directed Writing)',
      summary: 'Lock in Voice, Audience, Register, and Purpose during your first 2 minutes of planning before writing a single word.',
      comparison: {
        headers: ['Format', 'Opening & Closing Signals', 'Tone / Style'],
        rows: [
          ['Formal Letter', 'Dear Sir/Madam → Yours faithfully (or Mr X → sincerely)', 'Polite, structured, balanced'],
          ['Speech / Talk', 'Direct greeting, hook, sign-off (“Thank you”)', 'Engaging, rhetorical, spoken rhythm'],
          ['Magazine Article', 'Catchy headline + subheadings + lively lead', 'Semi-formal, vivid, audience-aware'],
          ['Journal / Diary', 'Date header, intimate first-person reflection', 'Personal, honest, emotive'],
          ['Interview', 'Print exact 3 bullet prompts as interviewer Qs', 'Natural voice matching character'],
        ],
      },
      points: [
        'Cover ALL three bullet prompts roughly equally in your own words — never invent random events that contradict the reading passage!',
      ],
    },
  ],
  eng_3_2: [
    {
      heading: 'Discursive & Argumentative Essay Blueprint',
      summary: 'Strong arguments evaluate BOTH sides honestly while steering clearly toward a convincing thesis.',
      points: [
        'Paragraph 1 (Hook + Thesis): introduce the debate briefly and state your clear overall stance (or nuanced middle position for discursive tasks).',
        'Paragraphs 2–4 (Core Arguments): Topic sentence → Specific real-world example → Analysis of impact → Link back to prompt.',
        'Paragraph 5 (Counter-argument + Rebuttal): “Critics often argue that… However, this overlooks…” — shows maturity and top-band evaluation!',
        'Conclusion: synthesise your strongest reasoning with a memorable final sentence (do NOT repeat body sentences word-for-word).',
      ],
    },
  ],
  eng_4_1: [
    {
      heading: 'Descriptive Writing: Sensory Zoom & Cinematic Planning',
      summary: 'Avoid turning a descriptive prompt into a fast-moving action plot — stay inside ONE rich moment and zoom like a camera lens.',
      points: [
        '4-shot camera plan: (1) Wide establishing shot (sky, atmosphere, temperature), (2) Zoom onto a contrasting focal object/person, (3) Micro close-up (texture, tiny sound, shadow), (4) Shift in time/light/mood (e.g. storm breaks, lights flicker on).',
        'Weave all 5 senses naturally (sight, sound, smell, touch, taste) instead of dumping a checklist.',
        'Replace weak adjectives (“nice”, “very cold”, “big”) with precise verbs and extended metaphors (“frost stitched lace across the panes”).',
      ],
    },
  ],
  eng_4_2: [
    {
      heading: 'Narrative Craft: Tension Curve & Realistic Character Voice',
      summary: 'Keep the plot tight — one central conflict, 1–2 developed characters, and a resonant ending earn higher marks than sprawling adventures.',
      points: [
        'Open IN MEDIAS RES (inside action, dialogue, or an intriguing detail) rather than “One sunny morning I woke up and brushed my teeth.”',
        'Show, don’t tell: instead of “He was nervous,” write “He folded the ticket into smaller and smaller squares until the ink stained his thumb.”',
        'Limit dialogue to 20–25% of the story and always use it to reveal character or escalate tension (new speaker = new line!).',
      ],
    },
  ],
  eng_5_1: [
    {
      heading: 'Eliminating Comma Splices & Punctuation Mastery',
      summary: 'Varying punctuation accurately lifts your writing immediately from mid-band to top-band accuracy.',
      points: [
        'Comma splice error: “The rain poured, we ran inside.” ❌ Fix in 3 ways: (1) Full stop: “…poured. We…” (2) Semicolon: “…poured; we…” (3) Conjunction: “…poured, so we…”',
        'Colon (:): introduces an explanation, quote, or list AFTER a complete sentence.',
        'Em dash (—) or paired brackets: drops in a sharp aside or dramatic emphasis.',
        'Apostrophe trap: “it’s” = “it is”; “its” = belonging to it (never “it’s tail”!).',
      ],
    },
  ],
  eng_5_2: [
    {
      heading: '5-Minute Paper 2 Proofreading Checklist',
      summary: 'Reserve the final 5 minutes strictly to catch careless SPaG slips — it is the fastest band-boost available.',
      points: [
        '1. Check tense consistency (did you accidentally jump from past to present inside one paragraph?).',
        '2. Hunt down comma splices and run-on sentences.',
        '3. Check common homophones: their/there/they’re, affect/effect, lose/loose, accept/except, weather/whether.',
        '4. Verify sentence openers vary (participle phrase, adverbial, short statement, complex clause).',
      ],
    },
  ],

  // === ESL (0510 / 0511) ===
  esl_1_1: [
    {
      heading: 'Scanning & Paraphrase-Matching Strategy',
      summary: 'ESL Reading answers rarely use the exact words printed in the question — always look for synonyms and parallel ideas.',
      points: [
        'Step 1: underline keywords (dates, names, numbers, negatives like “NOT”, “except”, “rarely”).',
        'Step 2: scan rapidly for matching themes/synonyms, then read one full sentence BEFORE and AFTER to verify context.',
        'Multiple matching trap: a keyword might appear in Text B as a distraction, while Text D expresses the actual meaning via paraphrase.',
      ],
    },
  ],
  esl_1_2: [
    {
      heading: 'Note-Making Rules Under Structured Headings',
      summary: 'Every distinct bullet placed under the RIGHT heading earns 1 content mark — accuracy of placement matters as much as wording.',
      points: [
        'Write short, clear noun/verb phrases (no need for full grammatical sentences).',
        'Check you haven’t accidentally duplicated the same point under two different headings.',
        'One clean idea per bullet line — if you cram 3 points on one line, examiners may still count them, or miss one in scanning!',
      ],
    },
  ],
  esl_2_1: [
    {
      heading: 'ESL Summary & Informal Email Templates',
      summary: 'Match tone perfectly: summaries are neutral and factual; emails to friends are warm, chatty, and personal.',
      points: [
        'Summary checklist: cover all required points, connect with discourse markers (firstly, furthermore, consequently), use own words where natural, stay inside word count.',
        'Informal email layout: friendly greeting (“Hi Maya,”), personal opening hook (“Hope your exams went well!”), 3 short paragraphs covering ALL 3 prompt bullets, relaxed sign-off (“Speak soon, / Best wishes, [First Name]”).',
        'Use contractions naturally (“I’m”, “you’ll”, “can’t”) and light idiomatic warmth in informal emails.',
      ],
    },
  ],
  esl_3_1: [
    {
      heading: 'Formal Reports, Articles & Reviews Blueprint',
      summary: 'Register is heavily weighted in ESL Writing — avoid slang, contractions, and overly casual “Hey guys!” in formal tasks.',
      comparison: {
        headers: ['Format', 'Structure', 'Register'],
        rows: [
          ['Report', 'Title → Introduction → Subheadings (Findings) → Recommendation', 'Objective, formal, impersonal'],
          ['Article', 'Catchy Title → Engaging intro → Balanced body → Memorable close', 'Semi-formal, persuasive'],
          ['Review', 'Title → Overview → Strengths & Weaknesses → Verdict/Rating', 'Lively, evaluative, informative'],
        ],
      },
      points: [
        'Always address EVERY bullet point in the prompt AND develop each with a specific reason or example.',
      ],
    },
  ],
  esl_3_2: [
    {
      heading: 'Listening Exam Traps & Distractor Defence',
      summary: 'In ESL Listening, speakers often mention ALL options before correcting themselves — wait until the speaker finishes!',
      points: [
        'Watch pivot words: “Actually…”, “On second thought…”, “I was going to…, until…”, “However…”.',
        'Double-check spelling of days, months, names, and numbers (e.g. fifteen vs fifty; thirteen vs thirty).',
        'Keep answers concise — writing extra irrelevant words can invalidate an otherwise right answer.',
      ],
    },
  ],
  esl_3_3: [
    {
      heading: 'Speaking Exam: Extending Answers Naturally (PEEL)',
      summary: 'Avoid one-word “Yes” or “Maybe” replies — extend every answer into 2–4 confident sentences.',
      points: [
        'Point → Reason → Personal Example → Brief Reflection/Future link.',
        'Useful linking phrases: “To be honest…”, “On the other hand…”, “What surprises me most is…”, “From my experience…”.',
        'It’s completely fine to pause briefly to think — use natural fillers (“That’s an interesting question…”) rather than silence.',
      ],
    },
  ],
  esl_4_1: [
    {
      heading: 'Core ESL Grammar Quick Reference (Tenses, Conditionals, Passive)',
      summary: 'Eliminate the three most frequent ESL grammar slips across Writing and Speaking.',
      comparison: {
        headers: ['Structure', 'Form & Example', 'Common Error'],
        rows: [
          ['Present Perfect', 'have/has + V3 (“She has lived here for 3 years”)', 'Using past simple with “since/for”'],
          ['1st Conditional', 'If + present, will + base (“If it rains, we’ll stay”)', 'Putting “will” inside the if-clause'],
          ['2nd Conditional', 'If + past, would + base (“If I had time, I would go”)', 'Using “will” instead of “would”'],
          ['Passive Voice', 'be + past participle (“The bridge was built in 2010”)', 'Forgetting “was/were/is/been”'],
        ],
      },
      points: [
        'Modal verbs check: “mustn’t” (forbidden) vs “don’t have to” (optional/not necessary).',
      ],
    },
  ],
  esl_4_2: [
    {
      heading: 'Discourse Markers & Vocabulary Upgrades',
      summary: 'Upgrade everyday words and repetitive connectors to lift your language band score.',
      points: [
        'Contrast: instead of “but” → however, although, whereas, despite, on the other hand.',
        'Addition: instead of “and/also” → moreover, furthermore, in addition, not only… but also.',
        'Cause/Result: therefore, consequently, as a result, owing to.',
        'Word upgrades: “very good” → outstanding / beneficial; “very bad” → severe / detrimental; “a lot of” → numerous / substantial.',
      ],
    },
  ],

  // === LITERATURE IN ENGLISH (0475) ===
  lit_1_1: [
    {
      heading: 'Analysing Poetic Form, Metre & Sound Devices',
      summary: 'Never simply spot a device (“this is alliteration”) — explain how the SOUND mirrors the poem’s emotion or physical action.',
      points: [
        'Sibilance (“s”, “sh”): whispering, secrecy, menace, snakes, or soothing sea waves.',
        'Plosives (“p”, “b”, “t”, “d”, “k”, “g”): harshness, anger, violence, sudden impacts.',
        'Enjambment (no end punctuation): momentum, breathless haste, overflowing emotion, or unstoppable time.',
        'Caesura (mid-line punctuation): hesitation, shock, grief, or a jarring split between two ideas.',
      ],
    },
    {
      heading: 'Form Clue Quick Check',
      summary: 'Check stanza layout before analysing individual words.',
      points: [
        '14 lines + volta (turn) = Sonnet (often love, conflict, or tension between ideal and reality). Irregular free verse = freedom, chaos, or raw spontaneous speech.',
      ],
    },
  ],
  lit_1_2: [
    {
      heading: 'High-Band Poetry Comparison Frame',
      summary: 'Weave comparisons throughout EVERY paragraph rather than writing two separate mini-essays glued together.',
      points: [
        'Focus on: (1) Shared theme/emotion, (2) Divergent tone/perspective, (3) Contrast in imagery or structural ending.',
        'Comparative connectors: “Similarly…”, “Equally striking…”, “In sharp contrast…”, “Whereas [Poet A] frames…, [Poet B]…”.',
      ],
    },
  ],
  lit_2_1: [
    {
      heading: 'Narrative Voice & Unreliable Narrators',
      summary: 'Ask WHO is telling the story, WHAT they conceal, and HOW that shapes reader sympathy.',
      points: [
        'First-person (“I”): intimate, biased, creates dramatic irony when readers see flaws the narrator denies.',
        'Third-person limited: tightly follows one character’s inner thoughts while maintaining slight distance.',
        'Third-person omniscient: god-like view across characters, useful for social critique and foreshadowing.',
      ],
    },
  ],
  lit_2_2: [
    {
      heading: 'Analysing Characterisation, Setting & Atmosphere',
      summary: 'Writers use weather, architecture, and contrast (pathetic fallacy) to reflect characters’ hidden turmoil.',
      points: [
        'Track how a character CHANGES from opening to climax — or refuses to change (tragic flaw).',
        'Examine juxtaposition: warmth vs cold, light vs shadow, silence vs clamour.',
        'Quote short 2–5 word micro-quotations and unpack individual loaded verbs or adjectives.',
      ],
    },
  ],
  lit_3_1: [
    {
      heading: 'Drama Essentials: Analysing Stagecraft & Audience Effect',
      summary: 'Plays are meant to be PERFORMED — always mention “audience” (not “reader”) and analyse stage directions alongside speech.',
      points: [
        'Dramatic irony: audience knows a deadly truth characters don’t → builds unbearable tension, pity, or dark comedy.',
        'Proxemics & lighting: closeness vs isolation on stage, harsh spotlight vs shadow.',
        'Soliloquy vs Aside: reveals private unfiltered conscience directly to the audience.',
      ],
    },
  ],
  lit_3_2: [
    {
      heading: 'Dialogue, Subtext & Tragic/Comic Turning Points',
      summary: 'Look at what characters AVOID saying, who interrupts whom, and who controls the most speaking lines.',
      points: [
        'Interruptions, pauses, and ellipses signify dominance, guilt, fear, or breakdown in trust.',
        'Short rapid exchanges (stichomythia) heighten argument speed and conflict intensity.',
      ],
    },
  ],
  lit_4_1: [
    {
      heading: 'PETAL Paragraph Architecture (Model Pattern)',
      summary: 'Every analytical body paragraph should prove one sharp point using tightly embedded evidence.',
      points: [
        'P — Point: clear thematic claim answering the exact question.',
        'E — Evidence: embed a short, exact quotation naturally inside your sentence.',
        'T — Technique: name the writer’s method concisely (verb, metaphor, caesura, irony).',
        'A — Analysis: zoom into 1–2 loaded words + explore alternative meanings or connotations.',
        'L — Link: connect back to the question, wider text arc, or audience/reader response.',
      ],
      examinerTip: 'Never drop long 4-line block quotes — embed crisp 3-word phrases so your ANALYSIS dominates the word count!',
    },
  ],
  lit_4_2: [
    {
      heading: 'Unseen Prose & Poetry 5-Minute Attack Plan',
      summary: 'Read twice with calm focus before planning: first for story/emotion, second with pen in hand for craft.',
      points: [
        'Read 1: Who is speaking? What happens? What is the dominant mood at the start vs the end?',
        'Read 2: Circle the 3 strongest images, 1 structural shift (turn/volta/climax), and 1 striking sound or punctuation choice.',
        'Organise chronologically (Beginning → Middle → End) or thematically — either works cleanly as long as you analyse the ENDING!',
      ],
    },
  ],
};
