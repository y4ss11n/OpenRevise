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
          },
        ],
        flashcards: [
          { id: 'fc_e1_2', topicId: 'eng_1_2', category: 'Application', front: 'When asked "explain in your own words what the writer means by X", what loses marks?', back: 'Copying root words from X verbatim instead of paraphrasing the exact meaning in context.' },
        ],
        questions: [
          {
            id: 'q_e1_2', topicId: 'eng_1_2', unitId: 'eng_u1', difficulty: 'Extended',
            question: 'If a travel writer describes an airport queue as "a glacial crawl of weary souls", the implicit attitude is:',
            options: ['Delighted and energetic', 'Frustrated by slow movement and exhaustion', 'Scientifically curious', 'Proud'], correctIndex: 1,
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
            heading: 'High-Scoring Writer’s Effect Paragraph Formula',
            summary: 'Quote short (1–4 words) → state literal sense → unpack imagery/verb connotation → link to overall atmosphere created.',
            examinerTip: 'Never write generic praise like "makes the reader want to read on"—specify WHAT atmosphere (e.g. claustrophobic dread, frantic urgency).',
          },
        ],
        flashcards: [
          { id: 'fc_e2_1', topicId: 'eng_2_1', category: 'Evaluation', front: 'How many distinct choices should you analyse in CAIE 0500 Writer’s Effect Q2(d)?', back: '3 powerful choices from the first paragraph and 3 from the second paragraph (6 total).' },
        ],
        questions: [
          {
            id: 'q_e2_1', topicId: 'eng_2_1', unitId: 'eng_u2', difficulty: 'Extended',
            question: 'Which response best analyses "The wildfire devoured the dry hillside"?',
            options: ['"It uses a metaphor which makes it interesting."', '"The verb ‘devoured’ personifies the fire as a ravenous predator, conveying unstoppable, greedy destruction."', '"The fire burnt trees quickly."', '"Wildfire is a compound noun."'], correctIndex: 1,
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
          },
        ],
        flashcards: [
          { id: 'fc_e3_1', topicId: 'eng_3_1', category: 'Application', front: 'How should a Speech differ in opening from a Formal Report?', back: 'A speech addresses listeners directly ("Good morning, fellow students...") with rhetorical devices; a report uses objective third-person headings ("Introduction", "Findings", "Recommendations").' },
        ],
        questions: [
          {
            id: 'q_e3_1', topicId: 'eng_3_1', unitId: 'eng_u3', difficulty: 'Extended',
            question: 'In Directed Writing, what separates a top-band developed point from copying the passage?',
            options: ['Using longer paragraphs', 'Interpreting the text’s clue to infer motives, consequences, and reactions in character voice', 'Quoting whole lines', 'Writing over 700 words'], correctIndex: 1,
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
          },
        ],
        flashcards: [
          { id: 'fc_e4_1', topicId: 'eng_4_1', category: 'Application', front: 'Why do descriptive responses lose marks when students include a dramatic car chase?', back: 'Turning description into an action plot violates the task purpose and weakens sustained imagery.' },
        ],
        questions: [
          {
            id: 'q_e4_1', topicId: 'eng_4_1', unitId: 'eng_u4', difficulty: 'Core',
            question: 'Which sentence best demonstrates "show, don’t tell" for fear?',
            options: ['"She felt extremely terrified."', '"Her knuckles whitened on the stair rail as the floorboards creaked behind her."', '"Fear entered her mind."', '"It was a scary house."'], correctIndex: 1,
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
            heading: 'Sentence Openers',
            summary: 'Mix simple, compound, and complex sentences—never open five sentences in a row with "The..." or "I...".',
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
            heading: 'Short-Answer Precision',
            summary: 'Write short direct answers—if the question asks for TWO reasons, list only two clear reasons.',
          },
        ],
        flashcards: [
          { id: 'fc_esl1_1', topicId: 'esl_1_1', category: 'Application', front: 'Why do multiple-matching questions rarely repeat exact passage words?', back: 'Examiners paraphrase ideas using synonyms to test comprehension rather than word-spotting.' },
        ],
        questions: [
          {
            id: 'q_esl1_1', topicId: 'esl_1_1', unitId: 'esl_u1', difficulty: 'Core',
            question: 'Which strategy best handles multiple-matching tasks?',
            options: ['Read every sentence aloud slowly', 'Highlight keywords in statements, scan sections for synonyms, and verify matches', 'Guess from titles', 'Copy full paragraphs'], correctIndex: 1,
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
            heading: 'Note-Making Rule',
            summary: 'Write one distinct point per bullet line; do not cram two points onto one bullet or repeat the same point under two headings.',
          },
        ],
        flashcards: [
          { id: 'fc_esl1_2', topicId: 'esl_1_2', category: 'Application', front: 'Should Note-Making answers be full essay paragraphs or brief bullet points?', back: 'Brief, accurate bullet points under each printed heading.' },
        ],
        questions: [
          {
            id: 'q_esl1_2', topicId: 'esl_1_2', unitId: 'esl_u1', difficulty: 'Core',
            question: 'What is the safest way to ensure full marks in Note-Making?',
            options: ['Write a 150-word introduction', 'Put one clear distinct fact on each line under the exact matching heading', 'Include personal ideas', 'Merge all headings'], correctIndex: 1,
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
            heading: 'Report vs Article',
            summary: 'Reports use To/From/Subject or headings ("Findings", "Recommendations") and formal passive/objective phrasing.',
          },
        ],
        flashcards: [
          { id: 'fc_esl3_1', topicId: 'esl_3_1', category: 'Application', front: 'Give three standard subheadings for a school report.', back: 'Introduction / Purpose, Current Situation (Findings), and Recommendations.' },
        ],
        questions: [
          {
            id: 'q_esl3_1', topicId: 'esl_3_1', unitId: 'esl_u2', difficulty: 'Extended',
            question: 'Which register belongs in a formal report to a school principal?',
            options: ['Slang and exclamation marks', 'Clear subheadings, objective tone, no contractions, and practical recommendations', 'Poetic rhyme', 'Text-message abbreviations'], correctIndex: 1,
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
            heading: 'Gap-Fill Accuracy',
            summary: 'Check singular/plural endings, units, and exact word-count limits (e.g. NO MORE THAN THREE WORDS).',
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
            heading: 'Fluency Over Perfection',
            summary: 'Natural phrasing ("From my perspective...", "On the other hand...") scores higher than memorised robotic scripts.',
          },
        ],
        flashcards: [
          { id: 'fc_esl3_3', topicId: 'esl_3_3', category: 'Application', front: 'How long should each Speaking response aim for?', back: '3–5 developed sentences giving a direct view, a reason, and a concrete example.' },
        ],
        questions: [
          {
            id: 'q_esl3_3', topicId: 'esl_3_3', unitId: 'esl_u3', difficulty: 'Core',
            question: 'What weakens a Speaking score most?',
            options: ['Pausing briefly to think', 'Giving single-word yes/no answers or reciting memorised speeches', 'Using varied connectors', 'Explaining reasons'], correctIndex: 1,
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
            heading: 'Despite vs Although',
            summary: '"Although" + full clause (Subject + Verb); "Despite / In spite of" + noun or -ing gerund (never "Despite of"!).',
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
          },
        ],
        flashcards: [
          { id: 'fc_lit1_1', topicId: 'lit_1_1', category: 'Definition', front: 'What is a "volta" in poetry?', back: 'A turning point or shift in tone, argument, or perspective (especially in sonnets).' },
        ],
        questions: [
          {
            id: 'q_lit1_1', topicId: 'lit_1_1', unitId: 'lit_u1', difficulty: 'Extended',
            question: 'What effect does repeated harsh plosive consonants (p, b, t, d, k) often create?',
            options: ['Soft whispered calm', 'Aggressive, forceful, or explosive tension', 'Sleepy rhythm', 'Musical rhyme only'], correctIndex: 1,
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
            summary: 'Compare poems inside EVERY body paragraph ("Whereas Poem A portrays nature as..., Poem B presents it as...") rather than writing two separate mini-essays.',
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
            heading: 'Foil Characters & Contrast',
            summary: 'Authors pair contrasting characters (foils) to sharpen moral dilemmas and character flaws.',
          },
        ],
        flashcards: [
          { id: 'fc_lit2_1', topicId: 'lit_2_1', category: 'Definition', front: 'How does third-person limited differ from omniscient narration?', back: 'Limited filters events through one character’s thoughts; omniscient knows every character’s inner thoughts.' },
        ],
        questions: [
          {
            id: 'q_lit2_1', topicId: 'lit_2_1', unitId: 'lit_u2', difficulty: 'Extended',
            question: 'Why might an author choose a limited first-person narrator in a mystery novel?',
            options: ['To reveal the culprit on page 1', 'To withhold information and restrict the reader to the narrator’s suspenseful discoveries', 'To avoid dialogue', 'To describe every character’s thoughts'], correctIndex: 1,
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
            heading: 'Extract + Whole Text Rule',
            summary: 'In passage-based questions, anchor 60–70% in close analysis of the printed extract and 30–40% in wider text arcs.',
          },
        ],
        flashcards: [
          { id: 'fc_lit2_2', topicId: 'lit_2_2', category: 'Application', front: 'What is a "foil" character?', back: 'A character whose traits contrast sharply with the protagonist to highlight specific qualities or flaws.' },
        ],
        questions: [
          {
            id: 'q_lit2_2', topicId: 'lit_2_2', unitId: 'lit_u2', difficulty: 'Core',
            question: 'What is the purpose of a foil character?',
            options: ['To provide comic relief only', 'To highlight key traits of another character through deliberate contrast', 'To narrate the epilogue', 'To confuse the timeline'], correctIndex: 1,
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
            heading: 'Dialogue Power Dynamics',
            summary: 'Who asks questions, who interrupts, and who speaks in commands vs hesitant dashes reveals shifting authority on stage.',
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
          },
        ],
        flashcards: [
          { id: 'fc_lit4_1', topicId: 'lit_4_1', category: 'Application', front: 'What does PETAL stand for in literature essays?', back: 'Point, Evidence (embedded quote), Technique, Analysis (zoom into words), Link to question/writer’s purpose.' },
        ],
        questions: [
          {
            id: 'q_lit4_1', topicId: 'lit_4_1', unitId: 'lit_u4', difficulty: 'Extended',
            question: 'Which approach scores highest on AO2/AO3 literary analysis?',
            options: ['Retelling the plot chronologically', 'Zooming into connotations of 2–3 word embedded quotes and linking to the writer’s wider message', 'Listing all metaphors without explaining effect', 'Copying 6-line block quotes'], correctIndex: 1,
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
            heading: 'The 3-Pass Unseen Method',
            summary: 'Pass 1: Read for literal gist & speaker. Pass 2: Mark opening/middle/ending tone shifts. Pass 3: Pick 5–6 rich phrases to analyse in depth.',
          },
        ],
        flashcards: [
          { id: 'fc_lit4_2', topicId: 'lit_4_2', category: 'Application', front: 'Why read an unseen poem twice before annotating?', back: 'First read captures overall voice and shifts; second read spots subtle imagery and structural contrasts.' },
        ],
        questions: [
          {
            id: 'q_lit4_2', topicId: 'lit_4_2', unitId: 'lit_u4', difficulty: 'Core',
            question: 'In an unseen response, what should you comment on alongside word choice?',
            options: ['Author’s birthplace', 'How structure, pacing, or tone evolves from beginning to end', 'How many pages the exam has', 'Font size'], correctIndex: 1,
            explanation: 'Tracking structural shifts demonstrates whole-text appreciation.', marks: 1,
          },
        ],
      },
    ],
  },
];
