import type { SyllabusUnit } from '../../types/study';

export const ENGLISH_UNITS: SyllabusUnit[] = [
  {
    id: 'eng_u1',
    number: 1,
    title: 'Reading Comprehension & Summary Writing',
    description: 'Explicit/implicit meanings, skimming & scanning, synthesis & concise summary craft.',
    topics: [
      {
        id: 'eng_1_1',
        unitId: 'eng_u1',
        code: 'E1.1',
        title: 'Explicit/Implicit Meanings & Summary Writing',
        subtitle: 'Inferring attitude, locating 15 content points & synthesising in own words (≤120 words)',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish explicit stated facts from implicit attitudes and subtext.',
          'Select 15 relevant content points and rewrite them concisely in own words without quotation or opinion.',
        ],
        keyTerms: [
          { term: 'Concise Own Words', definition: 'Paraphrasing extracted points objectively in third person without repeating text phrases or adding commentary.' },
        ],
        notes: [
          {
            heading: 'Paper 1 Summary Golden Rules',
            summary: '1) Write one continuous paragraph (no bullet lists). 2) Strictly ≤120 words. 3) Exclude examples, repetition, and introduction fluff.',
            examinerTip: 'Group related points using connectives ("Furthermore", "However", "Consequently") to earn top W5 Conciseness marks.',
          },
        ],
        flashcards: [
          { id: 'fc_e1_1', topicId: 'eng_1_1', category: 'Application', front: 'What should NEVER appear in a CAIE 0500 Summary response?', back: 'Direct quotations, personal opinion, introductions ("This passage is about..."), or bullet points.' },
        ],
        questions: [
          {
            id: 'q_e1_1', topicId: 'eng_1_1', unitId: 'eng_u1', difficulty: 'Core',
            question: 'What is the maximum recommended length for a Paper 1 Summary response in 0500?',
            options: ['60 words', '120 words', '250 words', '500 words'], correctIndex: 1,
            explanation: 'Cambridge 0500 specifies no more than 120 words for Summary Question 1(f).', marks: 1,
          },
        ],
      },
      {
        id: 'eng_1_2',
        unitId: 'eng_u1',
        code: 'E1.2',
        title: 'Vocabulary in Context & Writer’s Attitude',
        subtitle: 'Own-words explanation tasks, tone shifts & distinguishing fact vs bias',
        estimatedMinutes: 13,
        learningObjectives: [
          'Explain tricky idioms and metaphorical phrases clearly in your own words.',
          'Identify shifts in tone (e.g. sceptical → admiring, nostalgic → bitter).',
        ],
        keyTerms: [
          { term: 'Tone & Register', definition: 'Tone is the writer’s attitude; Register is formality tailored to audience and purpose.' },
        ],
        notes: [
          {
            heading: 'Own-Words Trap',
            summary: 'Never reuse the stem of the word you are defining—replace every key lexical word with an accurate contextual synonym.',
            points: [
              'Read the question stem carefully: if it asks for explicit facts, stay faithful to the text; if implicit, infer mood/attitude supported by a clue.',
              'Test your paraphrase by plugging it back into the original sentence—does it keep the exact tone and intensity?',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_e1_2', topicId: 'eng_1_2', category: 'Application', front: 'When asked "explain in your own words what the writer means by X", what loses marks?', back: 'Copying root words from X verbatim instead of paraphrasing the exact meaning in context.' },
        ],
        questions: [
          {
            id: 'q_e1_2', topicId: 'eng_1_2', unitId: 'eng_u1', difficulty: 'Extended',
            question: 'If a travel writer describes an airport queue as "a glacial crawl of weary souls", the implicit attitude is:',
            options: [
              'Calm admiration for the airport’s quiet efficiency',
              'Frustrated by slow movement and deep exhaustion',
              'Objective curiosity about passenger movement patterns',
              'Nostalgic fondness for long overnight journeys',
            ], correctIndex: 1,
            explanation: '"Glacial crawl" implies painfully slow progress; "weary" highlights exhaustion.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'eng_u2',
    number: 2,
    title: 'Writer’s Effect & Language Analysis',
    description: 'Word-level connotations, imagery, sensory detail & structural pacing across fiction/non-fiction.',
    topics: [
      {
        id: 'eng_2_1',
        unitId: 'eng_u2',
        code: 'E2.1',
        title: 'Writer’s Effect: Imagery & Word Choice',
        subtitle: '6-quote analytical method: literal meaning, connotations, device & emotional effect',
        estimatedMinutes: 16,
        learningObjectives: [
          'Select 3 vivid words/images from each specified paragraph (6 total).',
          'Explain exact literal meaning AND figurative connotations/effect on the reader.',
        ],
        keyTerms: [
          { term: 'Connotation', definition: 'Emotional or sensory associations carried by a word beyond its literal dictionary meaning.' },
        ],
        notes: [
          {
            heading: 'High-Scoring Writer’s Effect 4-Step Zoom Method',
            summary: 'Select 3 powerful words/images from EACH paragraph (6 total). Quote short (1–4 words) → state literal sense → unpack imagery/verb connotations → link directly to the atmosphere created.',
            points: [
              'Strong analysis names the exact word class or technique (e.g. verb, simile, sibilance, personification) AND unpacks its sensory/emotional associations.',
              'Example: In "the shadows clawed at the hallway", the verb "clawed" evokes a trapped predator trying to grab the narrator, creating claustrophobic dread.',
              'Structure each paragraph around an overall mood/effect ("Overall, Paragraph 1 creates an ominous, suffocating atmosphere..."), then zoom into your 3 chosen quotes.',
            ],
            diagram: {
              src: '/assets/diagrams/eng_writer_effect_layers.svg',
              alt: 'Four-step illustrated Writer’s Effect guide: Quote, Meaning, Zoom In, and Effect',
              caption: '4-step Writer’s Effect zoom method for top-band language analysis.',
            },
            examinerTip: 'Never write generic praise like "makes the reader want to read on"—specify WHAT atmosphere (e.g. claustrophobic dread, frantic urgency, fragile hope).',
          },
        ],
        flashcards: [
          { id: 'fc_e2_1', topicId: 'eng_2_1', category: 'Evaluation', front: 'How many distinct choices should you analyse in CAIE 0500 Writer’s Effect Q2(d)?', back: '3 powerful choices from the first paragraph and 3 from the second paragraph (6 total).' },
        ],
        questions: [
          {
            id: 'q_e2_1', topicId: 'eng_2_1', unitId: 'eng_u2', difficulty: 'Extended',
            question: 'Which response best analyses "The wildfire devoured the dry hillside"?',
            options: [
              '"The writer uses imagery here to make the hillside description more dramatic."',
              '"The verb ‘devoured’ casts the fire as a ravenous predator, suggesting greedy spread."',
              '"The sentence tells the reader plainly that the wildfire burned very rapidly."',
              '"‘Dry hillside’ creates contrast by stating that there had been little rainfall."',
            ], correctIndex: 1,
            explanation: 'Strong analysis unpacks specific connotations (ravenous predator) and effect (unstoppable destruction).', marks: 2,
          },
        ],
      },
      {
        id: 'eng_2_2',
        unitId: 'eng_u2',
        code: 'E2.2',
        title: 'Sentence Structure, Pacing & Rhetorical Craft',
        subtitle: 'Short minor sentences, listing, contrast, anaphora & tricolon in non-fiction',
        estimatedMinutes: 14,
        learningObjectives: [
          'Analyse how sentence length variation builds suspense or calm.',
          'Spot rhetorical questions, rule of three, emotive verbs, and structural contrasts.',
        ],
        keyTerms: [
          { term: 'Tricolon (Rule of Three)', definition: 'Three parallel words or clauses used to make an argument memorable and persuasive.' },
        ],
        notes: [
          {
            heading: 'Structure Beyond Single Words',
            summary: 'Explain WHY a short abrupt sentence follows a long multi-clause sentence (usually sudden shock, realisation, or finality).',
            comparison: {
              headers: ['Device', 'How It Looks', 'Typical Effect'],
              rows: [
                ['Anaphora', 'Repeated opening words ("We will…")', 'Builds rhythmic urgency & determination'],
                ['Tricolon', 'Rule of three parallel items', 'Makes argument complete & persuasive'],
                ['Short minor sentence', 'Abrupt 1–3 words ("Silence.")', 'Sudden tension, shock, or finality'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_e2_2', topicId: 'eng_2_2', category: 'Application', front: 'What effect does a sudden 2-word sentence after a long descriptive paragraph usually create?', back: 'Abrupt tension, shock, or dramatic emphasis.' },
        ],
        questions: [
          {
            id: 'q_e2_2', topicId: 'eng_2_2', unitId: 'eng_u2', difficulty: 'Core',
            question: 'Which device repeats the same opening phrase across consecutive sentences for emphasis?',
            options: ['Oxymoron', 'Anaphora', 'Onomatopoeia', 'Euphemism'], correctIndex: 1,
            explanation: 'Anaphora repeats an opening word/phrase across clauses.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'eng_u3',
    number: 3,
    title: 'Directed & Transactional Writing',
    description: 'Voice transformation, letters, reports, speeches, magazine articles & journal entries.',
    topics: [
      {
        id: 'eng_3_1',
        unitId: 'eng_u3',
        code: 'E3.1',
        title: 'VARP & Text Formats (Letters, Speeches, Articles)',
        subtitle: 'Voice, Audience, Register, Purpose & adapting persona to all 3 bullet prompts',
        estimatedMinutes: 16,
        learningObjectives: [
          'Address all 3 bullet prompts evenly while transforming source facts into a fresh persona.',
          'Format formal/informal letters, speeches, newspaper reports, articles, interviews, and journals.',
        ],
        keyTerms: [
          { term: 'VARP Framework', definition: 'Voice (persona), Audience (reader), Register (tone/formality), Purpose (inform/persuade/argue).' },
        ],
        notes: [
          {
            heading: 'Directed Writing Reading + Writing Balance',
            summary: '15 marks reward developing/evaluating ideas from the source text; 10–25 marks reward convincing persona, register, and structure.',
            comparison: {
              headers: ['Element', 'Question to Ask', 'Example Shift'],
              rows: [
                ['Voice & Audience', 'Who am I & who reads this?', 'Concerned student → school governor'],
                ['Register', 'Formal, semi-formal, or chatty?', 'No contractions in reports; warm in letters'],
                ['3 Bullet Prompts', 'Are ALL 3 given equal space?', 'Devote ~1–2 solid paragraphs per bullet'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_e3_1', topicId: 'eng_3_1', category: 'Application', front: 'How should a Speech differ in opening from a Formal Report?', back: 'A speech addresses listeners directly ("Good morning, fellow students...") with rhetorical devices; a report uses objective third-person headings ("Introduction", "Findings", "Recommendations").' },
        ],
        questions: [
          {
            id: 'q_e3_1', topicId: 'eng_3_1', unitId: 'eng_u3', difficulty: 'Extended',
            question: 'In Directed Writing, what separates a top-band developed point from copying the passage?',
            options: [
              'Expanding each sentence with longer descriptive adjectives and adverbs',
              'Inferring motives, consequences, and reactions logically in character voice',
              'Lifting complete source paragraphs and adding informal opening greetings',
              'Adding unrelated fictional subplots to reach a much higher total word count',
            ], correctIndex: 1,
            explanation: 'Development means expanding implicit clues logically in the persona’s voice.', marks: 2,
          },
        ],
      },
      {
        id: 'eng_3_2',
        unitId: 'eng_u3',
        code: 'E3.2',
        title: 'Discursive & Argumentative Essays',
        subtitle: 'Thesis statements, counter-arguments, concession & persuasive signposting',
        estimatedMinutes: 15,
        learningObjectives: [
          'Balance counter-arguments and rebuttals convincingly using topic sentences and discourse markers.',
        ],
        keyTerms: [
          { term: 'Rebuttal', definition: 'Acknowledging an opposing view before dismantling it with stronger evidence.' },
        ],
        notes: [
          {
            heading: 'Argument Essay Structure',
            summary: 'Hook + Thesis → 2–3 PEEL supporting arguments → Counter-argument + Rebuttal → Forward-looking Conclusion.',
            points: [
              'Strong concession-rebuttal pivots: "Admittedly, critics argue that… Nevertheless, real evidence demonstrates…"',
              'Avoid informal slang or "In this essay I am going to tell you"—open with a crisp statistic, paradox, or vivid scenario.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_e3_2', topicId: 'eng_3_2', category: 'Evaluation', front: 'Why include a counter-argument paragraph in an argumentative essay?', back: 'Addressing and refuting opposing views shows maturity, balance, and makes your stance far more persuasive.' },
        ],
        questions: [
          {
            id: 'q_e3_2', topicId: 'eng_3_2', unitId: 'eng_u3', difficulty: 'Core',
            question: 'Which connective best introduces a concession before a rebuttal?',
            options: ['Therefore', 'Admittedly... nevertheless', 'Similarly', 'For instance'], correctIndex: 1,
            explanation: '"Admittedly" concedes a valid point; "nevertheless" pivots back to your stronger counter.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'eng_u4',
    number: 4,
    title: 'Creative Composition: Descriptive & Narrative',
    description: 'Show-don’t-tell sensory description, zooming focus, narrative arcs & dialogue punctuation.',
    topics: [
      {
        id: 'eng_4_1',
        unitId: 'eng_u4',
        code: 'E4.1',
        title: 'Descriptive Writing & Sensory Zoom',
        subtitle: 'Avoiding plot bloat, wide-to-close focus shifts, synaesthesia & motif control',
        estimatedMinutes: 15,
        learningObjectives: [
          'Craft atmospheric description across 4–5 focused camera angles without slipping into a rushed story.',
          'Replace weak "there was / I saw" phrasing with precise sensory verbs and figurative motifs.',
        ],
        keyTerms: [
          { term: 'Zoom Technique', definition: 'Structuring description from wide panorama → mid-ground movement → close-up tactile detail → atmospheric shift.' },
        ],
        notes: [
          {
            heading: 'Descriptive vs Narrative Trap',
            summary: 'In descriptive prompts, keep action minimal—focus on light, sound, texture, smell, and mood transitions.',
            points: [
              'Plan 4–5 camera zooms: (1) wide sky/atmosphere, (2) crowd/landscape movement, (3) close-up sensory object, (4) contrasting quiet/chaos shift.',
              'Cut filter verbs ("I saw", "I heard", "There was") and let the imagery act directly.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_e4_1', topicId: 'eng_4_1', category: 'Application', front: 'Why do descriptive responses lose marks when students include a dramatic car chase?', back: 'Turning description into an action plot violates the task purpose and weakens sustained imagery.' },
        ],
        questions: [
          {
            id: 'q_e4_1', topicId: 'eng_4_1', unitId: 'eng_u4', difficulty: 'Core',
            question: 'Which sentence best demonstrates "show, don’t tell" for fear?',
            options: [
              '"She felt extremely terrified as she stared up at the dark staircase."',
              '"Her knuckles whitened on the rail as the floorboards creaked behind her."',
              '"An overwhelming wave of pure fear entered her mind immediately."',
              '"It was undeniably the scariest old house on the entire street."',
            ], correctIndex: 1,
            explanation: 'Physical reaction + sensory detail conveys fear vividly without naming the emotion.', marks: 1,
          },
        ],
      },
      {
        id: 'eng_4_2',
        unitId: 'eng_u4',
        code: 'E4.2',
        title: 'Narrative Craft, Tension & Resolution',
        subtitle: 'Single-incident focus, character motivation, pacing & purposeful endings',
        estimatedMinutes: 15,
        learningObjectives: [
          'Build a believable single-moment narrative arc within ~350–450 words.',
          'Punctuate dialogue cleanly and avoid clichés like "then I woke up and it was a dream".',
        ],
        keyTerms: [
          { term: 'In Medias Res', definition: 'Opening a narrative directly inside a moment of tension rather than with waking up or packing bags.' },
        ],
        notes: [
          {
            heading: 'Realistic Scope Rule',
            summary: 'One setting, two characters, one turning point beats an overstuffed 5-year epic.',
            points: [
              'Start "in medias res" (inside action/tension) and punctuate speech cleanly: new speaker = new line, punctuation INSIDE speech marks.',
              'End on a resonant image, circular echo of the opening, or earned shift in character awareness—never "it was all a dream".',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_e4_2', topicId: 'eng_4_2', category: 'Evaluation', front: 'Why should narrative compositions avoid "it was all a dream" endings?', back: 'Examiners view it as an unearned cliché that erases narrative tension.' },
        ],
        questions: [
          {
            id: 'q_e4_2', topicId: 'eng_4_2', unitId: 'eng_u4', difficulty: 'Core',
            question: 'What does opening a story "in medias res" mean?',
            options: ['Starting with a glossary', 'Starting right in the middle of action or tension', 'Ending with a cliffhanger', 'Using first-person plural'], correctIndex: 1,
            explanation: 'In medias res hooks the reader immediately inside an unfolding scene.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'eng_u5',
    number: 5,
    title: 'Grammar, Punctuation & Style Accuracy',
    description: 'Comma splices, semicolons, colons, apostrophes, active/passive voice & proofreading.',
    topics: [
      {
        id: 'eng_5_1',
        unitId: 'eng_u5',
        code: 'E5.1',
        title: 'Punctuation Mastery & Eliminating Comma Splices',
        subtitle: 'Fixing comma splices, semicolons, colons, em-dashes & possessive apostrophes',
        estimatedMinutes: 13,
        learningObjectives: [
          'Fix comma splices using full stops, semicolons, or coordinating conjunctions.',
          'Use colons to introduce explanations/lists and semicolons to link closely related independent clauses.',
        ],
        keyTerms: [
          { term: 'Comma Splice', definition: 'Error of joining two complete independent sentences with only a comma.' },
        ],
        notes: [
          {
            heading: 'High-Value Punctuation Check',
            summary: 'Leave 3 minutes at the end of every exam to hunt for comma splices, its/it’s errors, and tense drift.',
            comparison: {
              headers: ['Mark', 'Correct Job', 'Example'],
              rows: [
                ['Semicolon (;)', 'Links two complete related sentences', 'The storm broke; we ran inside.'],
                ['Colon (:)', 'Introduces a list, quote, or explanation', 'One truth remained: we were lost.'],
                ['Em-dash (—)', 'Dramatic pause or sharp aside', 'The door swung open—empty.'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_e5_1', topicId: 'eng_5_1', category: 'Application', front: 'Fix the comma splice: "The storm worsened, we ran inside."', back: '"The storm worsened; we ran inside." OR "The storm worsened, so we ran inside."' },
        ],
        questions: [
          {
            id: 'q_e5_1', topicId: 'eng_5_1', unitId: 'eng_u5', difficulty: 'Core',
            question: 'Which sentence is punctuated correctly without a comma splice?',
            options: ['I revised all week, I felt ready.', 'I revised all week; therefore, I felt ready.', 'I revised all week, however I was tired.', 'Its clear we revised.'], correctIndex: 1,
            explanation: 'A semicolon before conjunctive adverbs ("therefore") joins two independent clauses properly.', marks: 1,
          },
        ],
      },
      {
        id: 'eng_5_2',
        unitId: 'eng_u5',
        code: 'E5.2',
        title: 'Sentence Variety & Proofreading Checklist',
        subtitle: 'Subordinate clauses, fronted adverbials, parallel structure & tense consistency',
        estimatedMinutes: 12,
        learningObjectives: [
          'Vary sentence openers (participle phrases, prepositional openers, short punchy clauses).',
          'Maintain consistent past or present tense across an entire essay.',
        ],
        keyTerms: [
          { term: 'Parallel Structure', definition: 'Matching grammatical form across items in a list or comparison for rhythm and clarity.' },
        ],
        notes: [
          {
            heading: 'Sentence Openers & Proofreading Routine',
            summary: 'Mix simple, compound, and complex sentences—never open five sentences in a row with "The..." or "I...". Leave 3 minutes at the end to verify tense consistency and agreement.',
            points: [
              'Rotate openers: participle phrase ("Trembling against the wind, she..."), prepositional phrase ("Beneath the rusted bridge,..."), adverbial ("Reluctantly,...") and short punchy line ("It stopped.").',
              'Parallel structure check: match grammatical forms inside lists ("swimming, cycling, and running" — never mix gerunds with infinitives).',
              'Tense lock: decide past or present before writing Paragraph 1 and check verbs on every paragraph break.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_e5_2', topicId: 'eng_5_2', category: 'Application', front: 'Rewrite using a participle opener: "She looked out the window and noticed the fog."', back: '"Looking out the window, she noticed the thick fog."' },
        ],
        questions: [
          {
            id: 'q_e5_2', topicId: 'eng_5_2', unitId: 'eng_u5', difficulty: 'Core',
            question: 'Which sentence demonstrates correct parallel structure?',
            options: ['He likes swimming, cycling, and to run.', 'He likes swimming, cycling, and running.', 'He likes to swim, cycling, and runs.', 'He like swimming and run.'], correctIndex: 1,
            explanation: 'All three items use matching -ing gerund forms.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const ESL_UNITS: SyllabusUnit[] = [
  {
    id: 'esl_u1',
    number: 1,
    title: 'Reading Comprehension & Note-Making',
    description: 'Skimming/scanning, multiple-matching & structured bullet note-making.',
    topics: [
      {
        id: 'esl_1_1',
        unitId: 'esl_u1',
        code: 'ESL1.1',
        title: 'Reading Comprehension & Multiple Matching',
        subtitle: 'Locating exact details, paraphrased keywords & avoiding distractor traps',
        estimatedMinutes: 14,
        learningObjectives: [
          'Scan articles quickly for numbers, names, and paraphrased synonyms in comprehension questions.',
        ],
        keyTerms: [
          { term: 'Scanning vs Skimming', definition: 'Skimming reads quickly for main gist; scanning hunts for specific facts or keywords.' },
        ],
        notes: [
          {
            heading: 'Short-Answer Precision & Multiple Matching',
            summary: 'Write short direct answers—if the question asks for TWO reasons, list only two clear reasons. Highlight keywords in the prompt and scan the passage for synonyms instead of exact word matches.',
            points: [
              'Skim titles and first sentences first to map which paragraph covers which topic.',
              'Include essential units or qualifiers (e.g. "$9 today", "on Tuesdays only") whenever figures appear in the text.',
              'Never write a third guessed detail when asked for two—an incorrect extra point can cancel a mark.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_esl1_1', topicId: 'esl_1_1', category: 'Application', front: 'Why do multiple-matching questions rarely repeat exact passage words?', back: 'Examiners paraphrase ideas using synonyms to test comprehension rather than word-spotting.' },
        ],
        questions: [
          {
            id: 'q_esl1_1', topicId: 'esl_1_1', unitId: 'esl_u1', difficulty: 'Core',
            question: 'Which strategy best handles multiple-matching tasks?',
            options: [
              'Read every passage word-for-word from start to finish before checking statements',
              'Underline keywords in statements, scan sections for synonyms, and verify meaning',
              'Match statements using only the exact identical words copied in section titles',
              'Choose the longest paragraph whenever a statement mentions more than one detail',
            ], correctIndex: 1,
            explanation: 'Matching relies on spotting paraphrased ideas across short texts.', marks: 1,
          },
        ],
      },
      {
        id: 'esl_1_2',
        unitId: 'esl_u1',
        code: 'ESL1.2',
        title: 'Note-Making Under Structured Headings',
        subtitle: 'Extracting 7–9 exact text points neatly under given category headings',
        estimatedMinutes: 13,
        learningObjectives: [
          'Place distinct brief notes under the correct heading without duplicating points.',
        ],
        keyTerms: [
          { term: 'Heading Alignment', definition: 'Matching every bullet strictly to what its assigned heading asks for.' },
        ],
        notes: [
          {
            heading: 'Note-Making Rule & Heading Alignment',
            summary: 'Write one distinct point per bullet line; do not cram two points onto one bullet or repeat the same point under two headings. Keep each note brief, factual, and strictly tied to its heading.',
            points: [
              'Underline each heading keyword (e.g. "Benefits" vs "Drawbacks") before reading so notes never land under the wrong box.',
              'Count total bullets against the mark allocation (e.g. 7 or 9 marks = 7 or 9 distinct facts across the headings).',
              'Brief phrases are fine—drop filler like "The article mentions that..." to save time and keep ideas crystal clear.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_esl1_2', topicId: 'esl_1_2', category: 'Application', front: 'Should Note-Making answers be full essay paragraphs or brief bullet points?', back: 'Brief, accurate bullet points under each printed heading.' },
        ],
        questions: [
          {
            id: 'q_esl1_2', topicId: 'esl_1_2', unitId: 'esl_u1', difficulty: 'Core',
            question: 'What is the safest way to ensure full marks in Note-Making?',
            options: [
              'Write a brief continuous summary paragraph beneath each heading',
              'Put one distinct relevant fact per line under the matching heading',
              'Combine related details from every heading into one numbered list',
              'Add personal opinions alongside quoted facts to show engagement',
            ], correctIndex: 1,
            explanation: 'One distinct fact per bullet under the right heading makes marking clear.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'esl_u2',
    number: 2,
    title: 'Summary & Functional Writing',
    description: '80–100 word summaries, informal emails & formal reports/articles/reviews.',
    topics: [
      {
        id: 'esl_2_1',
        unitId: 'esl_u2',
        code: 'ESL2.1',
        title: 'Summary Writing & Informal Emails',
        subtitle: 'Own-words 100-word synthesis + friendly chatty email tone to friends/family',
        estimatedMinutes: 15,
        learningObjectives: [
          'Write focused summaries within 80–100 words using linking words and own phrasing.',
          'Write natural informal emails using contractions, greetings, and addressing all 3 prompts.',
        ],
        keyTerms: [
          { term: 'Informal Register', definition: 'Warm personal tone with contractions ("I’m", "can’t") and direct engagement.' },
        ],
        notes: [
          {
            heading: 'Email Checklist',
            summary: 'Open warmly ("Hi Maya, Hope you’re well!"), cover ALL three bullet prompts clearly, and sign off naturally.',
            points: [
              'Summaries (80–100 words): stay objective, cut examples/quotes/statistics, connect points smoothly with "Furthermore", "In addition", "However".',
              'Informal email sign-offs: "Write back soon!", "Take care,", "Best wishes," — never "Yours faithfully".',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_esl2_1', topicId: 'esl_2_1', category: 'Application', front: 'Should you use contractions like "I’m" and "won’t" in an informal email to a friend?', back: 'Yes—contractions make informal emails sound natural and authentic.' },
        ],
        questions: [
          {
            id: 'q_esl2_1', topicId: 'esl_2_1', unitId: 'esl_u2', difficulty: 'Core',
            question: 'Which opening fits an informal email to a friend?',
            options: ['"Dear Sir/Madam, I am writing to complain..."', '"Hi Sam, Guess what happened at school yesterday!"', '"To Whom It May Concern,"', '"Report: School Trip"'], correctIndex: 1,
            explanation: 'Warm conversational openings fit informal emails.', marks: 1,
          },
        ],
      },
      {
        id: 'esl_3_1',
        unitId: 'esl_u2',
        code: 'ESL2.2',
        title: 'Formal Reports, Articles & Reviews',
        subtitle: 'Structured report subheadings, persuasive school magazine articles & balanced reviews',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish formal report format (objective subheadings, no contractions, recommendation) from lively magazine articles.',
        ],
        keyTerms: [
          { term: 'Semi-Formal Article', definition: 'Engaging headline + rhetorical question hook + balanced points suited to student readers.' },
        ],
        notes: [
          {
            heading: 'Email vs Report vs Article: Register & Format Guide',
            summary: 'Matching your tone and layout to the audience wins easy marks in ESL writing papers. Always cover ALL bullet points in the task prompt equally.',
            comparison: {
              headers: ['Format', 'Tone & Contractions', 'Key Structure Features'],
              rows: [
                ['Informal Email', 'Warm & chatty (contractions OK)', 'Friendly greeting, phrasal verbs, warm sign-off'],
                ['Formal Report', 'Objective & formal (NO contractions)', 'Title, subheadings: Introduction, Findings, Recommendations'],
                ['Article / Review', 'Lively & engaging (semi-formal)', 'Catchy headline, rhetorical hook, balanced views + verdict'],
              ],
            },
            diagram: {
              src: '/assets/diagrams/esl_writing_formats.svg',
              alt: 'Three-column illustrated comparison of Informal Email, Formal Report, and Article formats',
              caption: 'Quick-check visual blueprint for the 3 core ESL writing formats.',
            },
            examinerTip:
              'Never copy whole sentences straight from the question prompt—paraphrase ideas using your own vocabulary and linking phrases ("Furthermore", "On the other hand", "In view of this").',
          },
        ],
        flashcards: [
          { id: 'fc_esl3_1', topicId: 'esl_3_1', category: 'Application', front: 'Give three standard subheadings for a school report.', back: 'Introduction / Purpose, Current Situation (Findings), and Recommendations.' },
        ],
        questions: [
          {
            id: 'q_esl3_1', topicId: 'esl_3_1', unitId: 'esl_u2', difficulty: 'Extended',
            question: 'Which register belongs in a formal report to a school principal?',
            options: [
              'Chatty anecdotes, informal idioms, and rhetorical questions throughout',
              'Clear subheadings, objective tone, no contractions, and practical actions',
              'Descriptive sensory imagery and dramatic first-person dialogue scenes',
              'Short conversational fragments with friendly greetings and sign-offs',
            ], correctIndex: 1,
            explanation: 'Formal reports use objective tone, subheadings, and constructive recommendations.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'esl_u3',
    number: 3,
    title: 'Listening & Speaking Skills',
    description: 'Listening for gist/detail/attitude, distractors & speaking topic cards.',
    topics: [
      {
        id: 'esl_3_2',
        unitId: 'esl_u3',
        code: 'ESL3.1',
        title: 'Listening for Detail & Speaker Attitude',
        subtitle: 'Self-correction distractors ("Actually, make that..."), implied opinion & spelling accuracy',
        estimatedMinutes: 14,
        learningObjectives: [
          'Listen past initial distractors where speakers change their mind ("We planned Tuesday, oh wait, Wednesday is better").',
        ],
        keyTerms: [
          { term: 'Self-Correction Distractor', definition: 'When a speaker states a date/price first and then corrects it; always verify the final confirmed detail.' },
        ],
        notes: [
          {
            heading: 'Gap-Fill Accuracy & Self-Correction Traps',
            summary: 'Check singular/plural endings, units, and exact word-count limits (e.g. NO MORE THAN THREE WORDS). Listen past the first option mentioned—speakers frequently reject or update their first choice.',
            points: [
              'Use the reading pause before audio plays to predict the word class needed (noun, number, time, adjective, or place).',
              'Listen for pivot phrases: "Actually...", "We planned... however...", "Last year it was... now it’s...".',
              'Check spelling and units during the second playback and transfer neatly without exceeding word limits.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_esl3_2', topicId: 'esl_3_2', category: 'Application', front: 'What is a classic Paper 2 Listening trap?', back: 'Mentioning option A first, then rejecting it ("Actually, it was closed, so we went to B").' },
        ],
        questions: [
          {
            id: 'q_esl3_2', topicId: 'esl_3_2', unitId: 'esl_u3', difficulty: 'Core',
            question: 'Speaker says: "Tickets were $12 last year, though with the student discount today it’s $9." What should you write?',
            options: ['$12', '$9', '$21', 'Free'], correctIndex: 1,
            explanation: 'Watch time markers ("today") and discounts to select the current accurate figure ($9).', marks: 1,
          },
        ],
      },
      {
        id: 'esl_3_3',
        unitId: 'esl_u3',
        code: 'ESL3.2',
        title: 'Speaking Exam & Extended Responses',
        subtitle: 'Developing 2–3 reasons per prompt, natural connectors & pronunciation clarity',
        estimatedMinutes: 13,
        learningObjectives: [
          'Avoid one-word "Yes/No" replies by adding reasons, examples, and contrasting perspectives.',
        ],
        keyTerms: [
          { term: 'PEEL Speaking Extension', definition: 'Point → Explain why → Give personal/real Example → Contrast or conclude.' },
        ],
        notes: [
          {
            heading: 'Fluency Over Perfection in Speaking',
            summary: 'Natural phrasing ("From my perspective...", "On the other hand...") scores higher than memorised robotic scripts. Aim for 3–5 developed sentences per question.',
            points: [
              'PEEL speaking habit: state your Point → Explain why → add a quick real Example → Contrast another viewpoint or Link back.',
              'If you slip on a word, calmly self-correct and keep flowing—brief thinking pauses sound completely natural.',
            ],
            examinerTip: 'Never give bare "Yes" or "No" answers or recite memorised essays off-topic; examiners reward genuine, interactive development.',
          },
        ],
        flashcards: [
          { id: 'fc_esl3_3', topicId: 'esl_3_3', category: 'Application', front: 'How long should each Speaking response aim for?', back: '3–5 developed sentences giving a direct view, a reason, and a concrete example.' },
        ],
        questions: [
          {
            id: 'q_esl3_3', topicId: 'esl_3_3', unitId: 'esl_u3', difficulty: 'Core',
            question: 'What weakens a Speaking score most?',
            options: [
              'Pausing briefly to organise a clear example before answering',
              'Giving bare yes/no replies or reciting a memorised prepared speech',
              'Using linking phrases to compare two opposing points of view',
              'Correcting a minor slip naturally while continuing the conversation',
            ], correctIndex: 1,
            explanation: 'Examiners assess natural interactive development, not one-word replies.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'esl_u4',
    number: 4,
    title: 'Grammar & Vocabulary Precision',
    description: 'Tenses, conditionals, passive voice, modals, relative clauses & academic connectors.',
    topics: [
      {
        id: 'esl_4_1',
        unitId: 'esl_u4',
        code: 'ESL4.1',
        title: 'Tenses, Conditionals & Passive Voice',
        subtitle: 'Present perfect vs past simple, 1st/2nd/3rd conditionals & passive transformations',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish completed past actions (Past Simple) from past-to-present links (Present Perfect).',
          'Use conditionals accurately ("If I had studied, I would have passed").',
        ],
        keyTerms: [
          { term: 'Second Conditional', definition: 'If + Past Simple, would + infinitive (hypothetical present/future situations).' },
        ],
        notes: [
          {
            heading: 'Grammar High-Score Check',
            summary: 'Using accurate complex structures (relative clauses, conditionals, passive voice) boosts Writing Language marks to top band.',
            comparison: {
              headers: ['Conditional', 'Pattern', 'Example'],
              rows: [
                ['1st (Real future)', 'If + present, will + inf', 'If I revise, I will pass.'],
                ['2nd (Hypothetical)', 'If + past simple, would + inf', 'If we used solar, bills would drop.'],
                ['3rd (Past regret)', 'If + had + V3, would have + V3', 'If I had checked, I would have spotted it.'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_esl4_1', topicId: 'esl_4_1', category: 'Formula', front: 'Structure of a Third Conditional sentence?', back: 'If + Past Perfect (had + past participle), would have + past participle.' },
        ],
        questions: [
          {
            id: 'q_esl4_1', topicId: 'esl_4_1', unitId: 'esl_u4', difficulty: 'Extended',
            question: 'Complete the sentence: "If our school _____ more solar panels, energy bills would drop."',
            options: ['installs', 'installed', 'will install', 'has installed'], correctIndex: 1,
            explanation: 'Second conditional pairs Past Simple ("installed") with "would drop".', marks: 1,
          },
        ],
      },
      {
        id: 'esl_4_2',
        unitId: 'esl_u4',
        code: 'ESL4.2',
        title: 'Discourse Markers & Lexical Range',
        subtitle: 'Contrast/cause/addition linkers, prepositions & avoiding repetitive "very good/bad"',
        estimatedMinutes: 12,
        learningObjectives: [
          'Upgrade repetitive basic words ("good", "bad", "thing") and use varied paragraph transitions.',
        ],
        keyTerms: [
          { term: 'Discourse Markers', definition: 'Signposting words ("Consequently", "Nevertheless", "In contrast") guiding reader logic.' },
        ],
        notes: [
          {
            heading: 'Despite vs Although & Academic Linkers',
            summary: '"Although" + full clause (Subject + Verb); "Despite / In spite of" + noun or -ing gerund (never "Despite of"!). Upgrading repeated words ("good", "bad", "but") immediately lifts Writing language marks.',
            comparison: {
              headers: ['Purpose', 'Upgraded Linkers', 'Grammar Trap to Avoid'],
              rows: [
                ['Contrast', 'Although / Whereas / Nevertheless', 'Never write "Despite of" or "Although the rain"'],
                ['Cause & Result', 'Consequently / Therefore / Owing to', 'Put a semicolon or full stop before "Therefore,"'],
                ['Addition', 'Furthermore / Moreover / In addition', 'Avoid repeating "Also... also..." every sentence'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_esl4_2', topicId: 'esl_4_2', category: 'Application', front: 'Correct the error: "Despite it rained, we played."', back: '"Although it rained, we played." OR "Despite the rain, we played."' },
        ],
        questions: [
          {
            id: 'q_esl4_2', topicId: 'esl_4_2', unitId: 'esl_u4', difficulty: 'Core',
            question: 'Which sentence is grammatically accurate?',
            options: ['Despite of the delay, we arrived early.', 'Despite the delay, we arrived early.', 'Although the delay, we arrived early.', 'However the delay, we arrived early.'], correctIndex: 1,
            explanation: '"Despite" takes a noun phrase directly with no "of".', marks: 1,
          },
        ],
      },
    ],
  },
];

export const LITERATURE_UNITS: SyllabusUnit[] = [
  {
    id: 'lit_u1',
    number: 1,
    title: 'Poetry Analysis & Comparison',
    description: 'Poetic form, rhythm, imagery, sound devices & comparing two poems.',
    topics: [
      {
        id: 'lit_1_1',
        unitId: 'lit_u1',
        code: 'LIT1.1',
        title: 'Poetic Form, Metre & Sound Devices',
        subtitle: 'Enjambment, caesura, sonnet/ballad form, sibilance, alliteration & volta shifts',
        estimatedMinutes: 15,
        learningObjectives: [
          'Link enjambment, caesura, and rhyme shifts directly to meaning and emotion.',
          'Analyse sibilance, plosives, and assonance without "feature-spotting".',
        ],
        keyTerms: [
          { term: 'Enjambment', definition: 'Line running into the next without punctuation, creating momentum, overflow, or breathless emotion.' },
          { term: 'Caesura', definition: 'Mid-line punctuation pause creating hesitation, shock, or reflection.' },
        ],
        notes: [
          {
            heading: 'Form Follows Meaning',
            summary: 'Never simply name "enjambment"—state HOW it mirrors the poem’s feeling (e.g. an unstoppable flood of memory).',
            points: [
              'Enjambment = momentum/overflow; Caesura = hesitation/shock/interruption; Volta = emotional or argumentative turning point.',
              'Sound devices: sibilance ("s/sh") for whispers/sinister hush; plosives ("p/b/t/d/k") for harshness/anger/impact.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_lit1_1', topicId: 'lit_1_1', category: 'Definition', front: 'What is a "volta" in poetry?', back: 'A turning point or shift in tone, argument, or perspective (especially in sonnets).' },
        ],
        questions: [
          {
            id: 'q_lit1_1', topicId: 'lit_1_1', unitId: 'lit_u1', difficulty: 'Extended',
            question: 'What effect does repeated harsh plosive consonants (p, b, t, d, k) often create?',
            options: [
              'Soft, hushed sibilance mimicking gentle wind or whispering',
              'Aggressive, forceful tension through abrupt bursts of sound',
              'Lulling, drawn-out smoothness slowing down the poem’s pace',
              'Light, playful lyricism highlighting a joyful turning point',
            ], correctIndex: 1,
            explanation: 'Plosive sounds physically burst air out, reinforcing anger, violence, or impact.', marks: 2,
          },
        ],
      },
      {
        id: 'lit_1_2',
        unitId: 'lit_u1',
        code: 'LIT1.2',
        title: 'Imagery, Symbolism & Poem Comparison',
        subtitle: 'Extended metaphors, personification, pathetic fallacy & comparing thematic attitudes',
        estimatedMinutes: 15,
        learningObjectives: [
          'Trace extended metaphors and pathetic fallacy across stanzas.',
          'Compare two poems point-by-point using similarities and subtle contrasts.',
        ],
        keyTerms: [
          { term: 'Pathetic Fallacy', definition: 'Attributing human emotions to weather or landscape to mirror mood.' },
        ],
        notes: [
          {
            heading: 'Integrated Comparison Structure',
            summary: 'Compare poems inside EVERY body paragraph ("Whereas Poem A portrays nature as..., Poem B presents it as...") rather than writing two separate mini-essays. Pair both similarities and subtle contrasts in tone and method.',
            points: [
              'Plan 3 thematic pairs (e.g. Attitude to Memory → Imagery of Light/Dark → Closing Resolution) before writing.',
              'Use precision comparison pivots: "Similarly...", "Echoing this...", "Conversely...", "Whereas Poet A relies on harsh plosives, Poet B softens tension with..."',
            ],
            examinerTip: 'Never forget pathetic fallacy and extended metaphors—trace how an image changes from stanza 1 to the final stanza.',
          },
        ],
        flashcards: [
          { id: 'fc_lit1_2', topicId: 'lit_1_2', category: 'Application', front: 'Why is an integrated comparison better than Poem A then Poem B?', back: 'Integrated paragraphs sustain comparative analysis (AO3) throughout the essay.' },
        ],
        questions: [
          {
            id: 'q_lit1_2', topicId: 'lit_1_2', unitId: 'lit_u1', difficulty: 'Core',
            question: 'Using brooding storm clouds to reflect a narrator’s grief is called:',
            options: ['Foreshadowing', 'Pathetic fallacy', 'Allusion', 'Dramatic irony'], correctIndex: 1,
            explanation: 'Pathetic fallacy mirrors character/speaker mood through weather or nature.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'lit_u2',
    number: 2,
    title: 'Prose Fiction & Narrative Craft',
    description: 'Narrative viewpoint, unreliable narrators, setting, characterisation & themes.',
    topics: [
      {
        id: 'lit_2_1',
        unitId: 'lit_u2',
        code: 'LIT2.1',
        title: 'Narrative Voice, Viewpoint & Unreliable Narrators',
        subtitle: 'First-person intimacy, third-person omniscient/limited & narrative bias',
        estimatedMinutes: 14,
        learningObjectives: [
          'Evaluate how narrative perspective shapes reader sympathy, suspicion, or irony.',
        ],
        keyTerms: [
          { term: 'Unreliable Narrator', definition: 'A narrator whose bias, naivety, or self-deception prompts readers to question their version of events.' },
        ],
        notes: [
          {
            heading: 'Narrative Viewpoint, Unreliable Narrators & Foil Characters',
            summary: 'Authors pair contrasting characters (foils) to sharpen moral dilemmas and character flaws, and pick viewpoints deliberately to control reader sympathy, suspicion, or irony.',
            comparison: {
              headers: ['Viewpoint', 'What Readers See', 'Typical Effect'],
              rows: [
                ['1st Person ("I")', 'One character’s biased thoughts & memories', 'Intimacy, suspense, or unreliable narrator tension'],
                ['3rd Person Limited', 'Outside view filtered through 1 protagonist', 'Close empathy with room for dramatic irony'],
                ['3rd Person Omniscient', 'All characters’ motives & future hints', 'Godlike authority, scale, and tragic foresight'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_lit2_1', topicId: 'lit_2_1', category: 'Definition', front: 'How does third-person limited differ from omniscient narration?', back: 'Limited filters events through one character’s thoughts; omniscient knows every character’s inner thoughts.' },
        ],
        questions: [
          {
            id: 'q_lit2_1', topicId: 'lit_2_1', unitId: 'lit_u2', difficulty: 'Extended',
            question: 'Why might an author choose a limited first-person narrator in a mystery novel?',
            options: [
              'To present every suspect’s private thoughts and hidden motives equally',
              'To withhold clues and confine readers to the narrator’s own discoveries',
              'To maintain a detached, god-like overview across all past timelines',
              'To prevent the reader from questioning the accuracy of witness statements',
            ], correctIndex: 1,
            explanation: 'Restricted viewpoint builds suspense and shared discovery.', marks: 2,
          },
        ],
      },
      {
        id: 'lit_2_2',
        unitId: 'lit_u2',
        code: 'LIT2.2',
        title: 'Characterisation, Setting & Tension',
        subtitle: 'Tracking character arc across extract vs whole novel, setting symbolism & pacing',
        estimatedMinutes: 14,
        learningObjectives: [
          'Link extract close-reading seamlessly to whole-text character arcs and thematic motifs.',
        ],
        keyTerms: [
          { term: 'Foreshadowing', definition: 'Subtle early clues hinting at future tragedy or conflict.' },
        ],
        notes: [
          {
            heading: 'Narrative Arc, Tension & the Extract + Whole Text Rule',
            summary: 'In passage-based essay questions, anchor 60–70% in close analysis of the printed extract and 30–40% in wider character arcs, themes, and structural foreshadowing across the whole text.',
            points: [
              'Track shifts in pacing (long flowing sentences slow time for dread; short blunt sentences accelerate action/shock).',
              'Use pathetic fallacy (weather mirroring mood), foil characters (contrasting traits), and cyclical endings to unlock higher-band structural analysis.',
              'Embed tiny quotes inside your own sentences ("Shakespeare presents Macbeth as increasingly ‘cabined, cribbed, confined’...") rather than dumping whole lines.',
            ],
            diagram: {
              src: '/assets/diagrams/lit_story_arc.svg',
              alt: 'Illustrated Freytag Pyramid narrative arc showing Exposition, Rising Action, Climax, Falling Action, and Resolution',
              caption: 'Freytag’s Narrative Arc: map where your extract sits along the story’s tension curve.',
            },
            examinerTip:
              'Always link structure back to audience/reader reaction—explain WHY the writer chose to delay a reveal or end on a cliffhanger.',
          },
        ],
        flashcards: [
          { id: 'fc_lit2_2', topicId: 'lit_2_2', category: 'Application', front: 'What is a "foil" character?', back: 'A character whose traits contrast sharply with the protagonist to highlight specific qualities or flaws.' },
        ],
        questions: [
          {
            id: 'q_lit2_2', topicId: 'lit_2_2', unitId: 'lit_u2', difficulty: 'Core',
            question: 'What is the purpose of a foil character?',
            options: [
              'To deliver the opening exposition and explain the setting’s history',
              'To highlight a main character’s key traits through sharp contrast',
              'To represent the author’s own direct moral judgement in the ending',
              'To resolve the central plot conflict without altering other roles',
            ], correctIndex: 1,
            explanation: 'Contrast illuminates character traits more sharply.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'lit_u3',
    number: 3,
    title: 'Drama & Stagecraft',
    description: 'Stage directions, dramatic irony, soliloquies, tension & audience response.',
    topics: [
      {
        id: 'lit_3_1',
        unitId: 'lit_u3',
        code: 'LIT3.1',
        title: 'Stage Directions, Dramatic Irony & Tension',
        subtitle: 'Analysing plays as live performance (lighting, props, pauses, exits & dramatic irony)',
        estimatedMinutes: 15,
        learningObjectives: [
          'Treat plays as live theatre—analysing stage directions, silences, proxemics, and audience knowledge.',
        ],
        keyTerms: [
          { term: 'Dramatic Irony', definition: 'When the audience knows a vital truth that characters on stage do not, generating tension or pathos.' },
          { term: 'Soliloquy', definition: 'Character speaking inner thoughts aloud alone on stage directly to the audience.' },
        ],
        notes: [
          {
            heading: 'Writing About Drama',
            summary: 'Always refer to "the audience" (not "the reader"!) and evaluate how stage directions shape performance.',
            points: [
              'Track stagecraft: lighting shifts, props (e.g. Inspector’s ring/photo), dramatic irony, exits/entrances, and silence.',
              'Soliloquy = honest inner mind revealed directly to the audience; Aside = quick private comment unheard by others on stage.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_lit3_1', topicId: 'lit_3_1', category: 'Evaluation', front: 'Why should drama essays refer to "the audience" rather than "the reader"?', back: 'Plays are written to be staged and watched live; lighting, pauses, and entrances affect an audience.' },
        ],
        questions: [
          {
            id: 'q_lit3_1', topicId: 'lit_3_1', unitId: 'lit_u3', difficulty: 'Core',
            question: 'Which device occurs when an audience knows a character is walking into a trap unseen by that character?',
            options: ['Pathetic fallacy', 'Dramatic irony', 'Personification', 'Oxymoron'], correctIndex: 1,
            explanation: 'Audience awareness exceeding character knowledge is dramatic irony.', marks: 1,
          },
        ],
      },
      {
        id: 'lit_3_2',
        unitId: 'lit_u3',
        code: 'LIT3.2',
        title: 'Dialogue, Subtext & Tragic/Comic Structure',
        subtitle: 'Interruptions, stichomythia, power dynamics in speech & climax/denouement',
        estimatedMinutes: 14,
        learningObjectives: [
          'Analyse power shifts in dialogue (turn length, imperatives, ellipses, interruptions).',
        ],
        keyTerms: [
          { term: 'Subtext', definition: 'Unspoken feelings or motives beneath polite or guarded surface dialogue.' },
        ],
        notes: [
          {
            heading: 'Dialogue Power Dynamics & Subtext',
            summary: 'Who asks questions, who interrupts, and who speaks in commands vs hesitant dashes reveals shifting authority on stage. Look beneath polite words for unspoken subtext and tension.',
            points: [
              'Power markers: imperatives ("Sit down."), longer uninterrupted speeches, rhetorical questions, and mocking repetition.',
              'Vulnerability markers: ellipses (...), broken dashes (—), short defensive replies, and stage-direction pauses.',
              'Stichomythia (rapid alternating 1-line clashes) accelerates pace and mirrors sharp conflict just before a climax.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_lit3_2', topicId: 'lit_3_2', category: 'Application', front: 'What can frequent dashes (—) or ellipses (...) in drama dialogue suggest?', back: 'Hesitation, emotional distress, evasion, or someone interrupting mid-thought.' },
        ],
        questions: [
          {
            id: 'q_lit3_2', topicId: 'lit_3_2', unitId: 'lit_u3', difficulty: 'Core',
            question: 'Rapid, alternating single-line exchanges between two arguing characters on stage is known as:',
            options: ['Prologue', 'Stichomythia', 'Monologue', 'Epilogue'], correctIndex: 1,
            explanation: 'Stichomythia uses quick back-and-forth lines to heighten verbal conflict.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'lit_u4',
    number: 4,
    title: 'Literary Essay Craft & Unseen Technique',
    description: 'Embedding short quotes, PETAL paragraphs, authorial intent & unseen 45-minute planning.',
    topics: [
      {
        id: 'lit_4_1',
        unitId: 'lit_u4',
        code: 'LIT4.1',
        title: 'PETAL Paragraphs & Embedded Quotation',
        subtitle: 'Conceptual thesis, micro-quotes, language/structure analysis & authorial purpose',
        estimatedMinutes: 14,
        learningObjectives: [
          'Embed brief 1–5 word quotations syntactically inside analytical sentences.',
          'Evaluate WHY the writer made a choice (authorial message / context) rather than retelling plot.',
        ],
        keyTerms: [
          { term: 'Micro-Quotation', definition: 'Short selected phrase woven seamlessly into a grammatical analytical sentence.' },
        ],
        notes: [
          {
            heading: 'Never Retell the Story',
            summary: 'Every sentence should make an analytical claim about HOW the writer uses methods to shape theme or character.',
            points: [
              'PETAL checklist: Point (conceptual idea) → Evidence (1–5 word embedded quote) → Technique (precise term) → Analysis (zoom into 2+ connotations) → Link (writer’s message/context).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_lit4_1', topicId: 'lit_4_1', category: 'Application', front: 'What does PETAL stand for in literature essays?', back: 'Point, Evidence (embedded quote), Technique, Analysis (zoom into words), Link to question/writer’s purpose.' },
        ],
        questions: [
          {
            id: 'q_lit4_1', topicId: 'lit_4_1', unitId: 'lit_u4', difficulty: 'Extended',
            question: 'Which approach scores highest on AO2/AO3 literary analysis?',
            options: [
              'Retelling the plot chronologically while naming key themes at the end',
              'Zooming into short embedded quotes and linking choices to writer’s intent',
              'Listing every literary device found without unpacking specific effects',
              'Copying long full-sentence block quotations to cover multiple themes',
            ], correctIndex: 1,
            explanation: 'Close lexical zooming paired with writer’s intent earns top analysis bands.', marks: 2,
          },
        ],
      },
      {
        id: 'lit_4_2',
        unitId: 'lit_u4',
        code: 'LIT4.2',
        title: 'Unseen Prose & Poetry Exam Strategy',
        subtitle: '10-minute annotation blueprint: title, voice, structure shifts, 3 key images & conclusion',
        estimatedMinutes: 13,
        learningObjectives: [
          'Annotate an unseen passage or poem methodically in 10 minutes before writing.',
        ],
        keyTerms: [
          { term: 'Structural Arc', definition: 'How mood, focus, or perspective shifts from the opening line to the closing image.' },
        ],
        notes: [
          {
            heading: 'The 3-Pass Unseen Method (10-Minute Plan)',
            summary: 'Pass 1: Read for literal gist & speaker. Pass 2: Mark opening/middle/ending tone shifts. Pass 3: Pick 5–6 rich phrases to analyse in depth alongside structural choices.',
            points: [
              'Minute 1–3 (Gist): Circle the title, speaker/narrator, setting, and central emotional conflict.',
              'Minute 4–7 (Shifts): Draw lines where tone, stanza length, or pacing changes (e.g. calm → dread, question → certainty).',
              'Minute 8–10 (Select): Star 5–6 vivid micro-quotes covering language, imagery, and sound—then draft a sharp 1-sentence thesis.',
            ],
            examinerTip: 'Even if a single line confuses you, anchor your essay on the lines you DO understand clearly and track how mood changes across the whole passage.',
          },
        ],
        flashcards: [
          { id: 'fc_lit4_2', topicId: 'lit_4_2', category: 'Application', front: 'Why read an unseen poem twice before annotating?', back: 'First read captures overall voice and shifts; second read spots subtle imagery and structural contrasts.' },
        ],
        questions: [
          {
            id: 'q_lit4_2', topicId: 'lit_4_2', unitId: 'lit_u4', difficulty: 'Core',
            question: 'In an unseen response, what should you comment on alongside word choice?',
            options: [
              'Detailed biographical notes about the writer’s childhood and school',
              'How structure, pacing, or tone shifts from the opening to the close',
              'How closely the extract resembles other famous novels of that decade',
              'Personal guesses about what happened to each character after page ten',
            ], correctIndex: 1,
            explanation: 'Tracking structural shifts demonstrates whole-text appreciation.', marks: 1,
          },
        ],
      },
    ],
  },
];
