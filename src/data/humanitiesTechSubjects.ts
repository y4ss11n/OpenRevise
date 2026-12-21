import type { SyllabusUnit } from '../types/study';

export const ENGLISH_UNITS: SyllabusUnit[] = [
  {
    id: 'eng_u1',
    number: 1,
    title: 'Reading Comprehension & Summary Writing',
    description: 'Explicit vs implicit inference, selecting concise content points & paraphrasing in your own words.',
    topics: [
      {
        id: 'eng_1_1',
        unitId: 'eng_u1',
        code: 'E1.1',
        title: 'Summary & Inference Techniques',
        subtitle: 'Paraphrasing without lifting, tracking 15 content points & implicit meaning (0500 & 4EA1)',
        estimatedMinutes: 14,
        learningObjectives: [
          'Select relevant content points accurately and paraphrase them concisely without copying.',
          'Infer unstated attitudes, bias, and implicit meaning from subtle word choices.',
        ],
        keyTerms: [
          { term: 'Paraphrase', definition: 'Restating ideas from the text in your own words without lifting full phrases.' },
          { term: 'Implicit Meaning', definition: 'Attitudes or facts suggested between the lines rather than stated directly.' },
        ],
        notes: [
          {
            heading: 'Scoring Full Marks on Paper 1 Summary Tasks',
            summary: 'Cambridge 0500 Q1(f) and Edexcel 4EA1 summary questions award marks for distinct content points plus concise own-words expression.',
            points: [
              'Highlight 12–15 separate factual ideas from the target passage BEFORE writing.',
              'Leave out anecdotes, examples, statistics unless vital, dialogue, and your own personal opinion.',
              'Combine related points using linking words ("Furthermore", "However", "In contrast") to stay within the word limit.',
            ],
            examinerTip: 'Never write an introduction or conclusion in an IGCSE summary—jump straight into point #1 on the very first line!',
          },
        ],
        flashcards: [
          { id: 'fc_e1_1', topicId: 'eng_1_1', category: 'Evaluation', front: 'Why should you avoid copying whole sentences in a Summary question?', back: 'Cambridge and Edexcel award Writing marks for conciseness and using your own words rather than lifting text.' },
          { id: 'fc_e1_2', topicId: 'eng_1_1', category: 'Application', front: 'How many distinct points should you aim to include in an IGCSE summary?', back: 'Around 12 to 15 clear, non-repetitive content points.' },
        ],
        questions: [
          {
            id: 'q_e1_1', topicId: 'eng_1_1', unitId: 'eng_u1', difficulty: 'Core',
            question: 'What should be omitted from a factual Summary response?',
            options: [
              'Concise linking connectives',
              'Direct examples, repetitions, and your own personal opinions',
              'Relevant points from the passage',
              'Formal objective tone',
            ],
            correctIndex: 1,
            explanation: 'Summaries must stay strictly factual, concise, and avoid anecdotes, repetition, or personal commentary.',
            marks: 1,
          },
          {
            id: 'q_e1_2', topicId: 'eng_1_1', unitId: 'eng_u1', difficulty: 'Extended',
            question: 'Why is writing an introductory hook ("In this essay, the author explores...") discouraged in an IGCSE summary?',
            options: [
              'Examiners dislike formal openings',
              'It wastes precious words within the word limit without earning any content marks',
              'Summaries must be written as bullet lists',
              'You lose marks for full stops',
            ],
            correctIndex: 1,
            explanation: 'Every word in a 120-word summary counts; opening filler adds zero content marks.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'eng_u2',
    number: 2,
    title: 'Writer’s Effect, Language & Structure',
    description: 'Zooming in on imagery, semantic fields, syntax, tone shifts & comparative analysis.',
    topics: [
      {
        id: 'eng_2_1',
        unitId: 'eng_u2',
        code: 'E2.1',
        title: 'Writer’s Effect & Imagery Analysis',
        subtitle: 'PEEL paragraphs, connotations, semantic fields & literary devices',
        estimatedMinutes: 15,
        learningObjectives: [
          'Analyse how a writer uses diction, metaphors, and sentence structure to create specific atmospheric effects.',
          'Avoid vague phrases ("draws the reader in") by explaining exact emotional connotations.',
        ],
        keyTerms: [
          { term: 'Connotation', definition: 'The emotional or associative meaning a word carries beyond its literal dictionary definition.' },
          { term: 'Semantic Field', definition: 'A group of words sharing a common theme (e.g., words of warfare or decay) sustained across a paragraph.' },
        ],
        notes: [
          {
            heading: '3-Step Writer’s Effect Formula',
            summary: 'Quote short 1–3 word phrases, explain literal meaning, then unpack connotations and atmospheric impact.',
            points: [
              'Select 3 strong images per paragraph rather than quoting whole sentences.',
              'Name the technique accurately (sibilance, personification, violent verb, oxymoron).',
              'Link explicitly to how it shapes the reader’s impression of the setting, character, or tension.',
            ],
            examinerTip: 'For Edexcel 4EA1 Q4/Q5 and Cambridge 0500 Q2(d), embed short quotations directly into your sentence and zoom in on individual word choices.',
          },
        ],
        flashcards: [
          { id: 'fc_e2_1', topicId: 'eng_2_1', category: 'Application', front: 'What three steps belong in a Writer’s Effect paragraph?', back: '1) Short embedded quote. 2) Literal meaning + technique. 3) Connotation and exact mood/effect on the reader.' },
          { id: 'fc_e2_2', topicId: 'eng_2_1', category: 'Definition', front: 'What is a Semantic Field?', back: 'A cluster of words linked by a shared topic or mood used across a passage to reinforce tone.' },
        ],
        questions: [
          {
            id: 'q_e2_1', topicId: 'eng_2_1', unitId: 'eng_u2', difficulty: 'Extended',
            question: 'Which approach earns the highest marks on a Writer’s Effect question?',
            options: [
              'Quoting an entire paragraph and saying it sounds dramatic',
              'Selecting short imagery quotes and analysing exact word connotations and reader impact',
              'Listing literary terms without quoting from the text',
              'Summarising the plot of the passage',
            ],
            correctIndex: 1,
            explanation: 'Examiners reward close analysis of brief, well-chosen phrases linking word connotations to specific atmospheric effects.',
            marks: 2,
          },
          {
            id: 'q_e2_2', topicId: 'eng_2_1', unitId: 'eng_u2', difficulty: 'Core',
            question: 'The phrase "the fog crept stealthily like a thief" combines which two techniques?',
            options: ['Onomatopoeia and rhyme', 'Personification and simile', 'Alliteration and pun', 'Hyperbole and irony'],
            correctIndex: 1,
            explanation: '"crept stealthily" gives the fog human intent (personification), while "like a thief" compares it directly (simile).',
            marks: 1,
          },
        ],
      },
      {
        id: 'eng_2_2',
        unitId: 'eng_u2',
        code: 'E2.2',
        title: 'Comparing Texts & Structural Shifts (4EA1 / 0500)',
        subtitle: 'Perspective shifts, pacing, sentence lengths & balanced comparative connectives',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare perspectives, tone, and structural choices across two non-fiction passages.',
          'Explain how short sentences, lists, and paragraph shifts control pacing.',
        ],
        keyTerms: [
          { term: 'Juxtaposition', definition: 'Placing two contrasting ideas, images, or settings side by side to highlight their differences.' },
          { term: 'Tone Shift', definition: 'A noticeable change in a writer’s attitude or mood partway through a passage.' },
        ],
        notes: [
          {
            heading: 'Balanced Text Comparison',
            summary: 'Never write half an essay about Text A and half about Text B separately—compare point by point using "Whereas", "Similarly", and "In contrast".',
          },
        ],
        flashcards: [
          { id: 'fc_e2_3', topicId: 'eng_2_2', category: 'Evaluation', front: 'How can sentence structure build tension in a passage?', back: 'Contrasting long complex descriptive sentences with abrupt single-clause or one-word sentences at moments of crisis.' },
        ],
        questions: [
          {
            id: 'q_e2_3', topicId: 'eng_2_2', unitId: 'eng_u2', difficulty: 'Extended',
            question: 'When comparing how two writers present fear, what structure earns top band marks?',
            options: [
              'Retelling Text 1 then retelling Text 2 separately',
              'Integrated point-by-point comparison linking methods and attitudes with embedded quotes from both texts',
              'Counting how many paragraphs each text has',
              'Writing only about whichever text is longer',
            ],
            correctIndex: 1,
            explanation: 'Integrated comparison demonstrates synthesis of both writers’ perspectives and language choices.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'eng_u3',
    number: 3,
    title: 'Directed, Transactional & Creative Writing',
    description: 'Adapting Voice, Audience, Register & Purpose (VARP) plus narrative & descriptive craft.',
    topics: [
      {
        id: 'eng_3_1',
        unitId: 'eng_u3',
        code: 'E3.1',
        title: 'Directed & Transactional Writing (VARP)',
        subtitle: 'Speeches, formal letters, reports, magazine articles & evaluating passage ideas',
        estimatedMinutes: 15,
        learningObjectives: [
          'Adapt register, tone, and layout for speeches, articles, letters, and reports.',
          'Develop and evaluate implicit ideas from a source passage in your own voice.',
        ],
        keyTerms: [
          { term: 'Register', definition: 'The level of formality in language chosen to suit audience and purpose (e.g., formal report vs persuasive speech).' },
          { term: 'Rhetorical Question', definition: 'A question asked for persuasive impact rather than expecting an answer.' },
        ],
        notes: [
          {
            heading: 'Mastering Form, Audience & Purpose (VARP)',
            summary: 'Before writing a single word in Paper 2, check Voice, Audience, Register, and Purpose.',
            points: [
              'Articles: catchy headline, subheadings, engaging hook, balanced persuasive arguments.',
              'Formal Letters/Reports: clear formal salutation, objective evidence, structured recommendations.',
              'Speeches: direct address ("Ladies and gentlemen", "Fellow students"), tricolon (rule of three), emotive appeal.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_e3_1', topicId: 'eng_3_1', category: 'Application', front: 'What does VARP stand for in Directed Writing?', back: 'Voice (who are you writing as), Audience (who reads it), Register (formal/informal), Purpose (persuade/inform/advise).' },
        ],
        questions: [
          {
            id: 'q_e3_1', topicId: 'eng_3_1', unitId: 'eng_u3', difficulty: 'Core',
            question: 'When asked to write a formal report to a school principal, which register is appropriate?',
            options: [
              'Slang and text abbreviations',
              'Clear, polite, objective formal English with structured headings',
              'Poetic metaphors throughout',
              'Second-person imperatives only',
            ],
            correctIndex: 1,
            explanation: 'A report to a senior authority requires formal, objective register and clear structural headings.',
            marks: 1,
          },
          {
            id: 'q_e3_2', topicId: 'eng_3_1', unitId: 'eng_u3', difficulty: 'Extended',
            question: 'In a Directed Writing task based on a reading text, what earns the Reading marks?',
            options: [
              'Inventing completely unrelated fictional characters',
              'Selecting, transforming, and evaluating ideas grounded in the passage',
              'Copying three whole paragraphs word for word',
              'Using as many exclamation marks as possible',
            ],
            correctIndex: 1,
            explanation: 'Directed Writing assesses how convincingly you adapt and develop ideas from the passage into a new text type.',
            marks: 2,
          },
        ],
      },
      {
        id: 'eng_3_2',
        unitId: 'eng_u3',
        code: 'E3.2',
        title: 'Descriptive & Narrative Composition',
        subtitle: 'Show-don’t-tell, sensory imagery, circular structure & punctuation variety',
        estimatedMinutes: 14,
        learningObjectives: [
          'Craft vivid sensory descriptions without relying on a rushed plot.',
          'Use dialogue sparingly and control punctuation (semicolons, colons, dashes) for pacing.',
        ],
        keyTerms: [
          { term: 'In Medias Res', definition: 'Opening a story directly in the middle of action or atmosphere rather than backstory.' },
          { term: 'Pathetic Fallacy', definition: 'Mirroring a character’s mood or tension through weather or natural surroundings.' },
        ],
        notes: [
          {
            heading: 'Show, Don’t Tell & Sentence Craft',
            summary: 'In descriptive essays, avoid turning the piece into a plot-heavy story—zoom through 3–4 vivid sensory zones instead.',
          },
        ],
        flashcards: [
          { id: 'fc_e3_2', topicId: 'eng_3_2', category: 'Definition', front: 'What is Pathetic Fallacy?', back: 'Attributing human emotion to weather/environment to mirror the mood (e.g., "the bruised sky wept").' },
        ],
        questions: [
          {
            id: 'q_e3_3', topicId: 'eng_3_2', unitId: 'eng_u3', difficulty: 'Core',
            question: 'Which sentence demonstrates "show, don’t tell" for fear?',
            options: [
              'He felt very scared in the dark hallway.',
              'His knuckles whitened around the doorknob as cold sweat traced his spine.',
              'Fear entered his mind quickly.',
              'He thought the corridor was scary.',
            ],
            correctIndex: 1,
            explanation: 'Physical sensory details ("knuckles whitened", "cold sweat") show fear vividly without naming the emotion.',
            marks: 1,
          },
        ],
      },
    ],
  },
];

export const CS_UNITS: SyllabusUnit[] = [
  {
    id: 'cs_u1',
    number: 1,
    title: 'Data Representation & Compression',
    description: 'Binary, hexadecimal, two’s complement, text/images/sound & lossy vs lossless compression.',
    topics: [
      {
        id: 'cs_1_1',
        unitId: 'cs_u1',
        code: 'CS1.1',
        title: 'Binary, Hexadecimal & Two’s Complement',
        subtitle: 'Conversions, binary shifts, overflow errors & signed negative integers',
        estimatedMinutes: 16,
        learningObjectives: [
          'Convert fluently between denary, 8-bit binary, and hexadecimal.',
          'Perform logical binary shifts (×2ⁿ / ÷2ⁿ) and identify overflow.',
          'Represent negative integers in 8-bit two’s complement.',
        ],
        keyTerms: [
          { term: 'Hexadecimal', definition: 'Base-16 system (0–9, A–F) used as compact shorthand for binary (1 hex digit = 4 bits).' },
          { term: 'Overflow Error', definition: 'Occurs when the result of an arithmetic operation exceeds the maximum value representable in the allocated bits (e.g., >255 in 8-bit unsigned).' },
        ],
        notes: [
          {
            heading: 'Binary, Hex & Signed Numbers',
            summary: 'Computers process binary internally, while programmers read hex for MAC addresses, IPv6, RGB colours, and memory dumps.',
            formula: {
              label: '8-Bit Place Values & Shifts',
              expression: '128  64  32  16  8  4  2  1   |   Left shift × n = ×2ⁿ',
              example: 'Denary 202 = 128 + 64 + 8 + 2 = 11001010 in binary = CA in hexadecimal.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_cs1_1', topicId: 'cs_1_1', category: 'Formula', front: 'Convert binary 1101 0110 to Hexadecimal.', back: '1101 = 13 (D), 0110 = 6 -> D6.' },
          { id: 'fc_cs1_2', topicId: 'cs_1_1', category: 'Formula', front: 'How do you negate a positive binary byte in Two’s Complement?', back: 'Invert every bit (0<->1) and add 1.' },
        ],
        questions: [
          {
            id: 'q_cs1_1', topicId: 'cs_1_1', unitId: 'cs_u1', difficulty: 'Extended',
            question: 'What is the hexadecimal equivalent of the denary number 202?',
            options: ['B8', 'CA', 'D2', 'EA'], correctIndex: 1,
            explanation: '202 = 12×16 + 10. 12 is C and 10 is A -> CA.', marks: 2,
          },
          {
            id: 'q_cs1_2', topicId: 'cs_1_1', unitId: 'cs_u1', difficulty: 'Extended',
            question: 'What happens to an unsigned binary integer when you shift it left by 2 places (without overflow)?',
            options: ['Divided by 2', 'Divided by 4', 'Multiplied by 2', 'Multiplied by 4'], correctIndex: 3,
            explanation: 'Each left shift multiplies by 2; 2 left shifts multiply by 2² = 4.', marks: 2,
          },
        ],
      },
      {
        id: 'cs_1_2',
        unitId: 'cs_u1',
        code: 'CS1.2',
        title: 'Multimedia Representation & Compression',
        subtitle: 'ASCII/Unicode, bitmap resolution/colour depth, audio sampling & RLE/lossy compression',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate image and sound file sizes from resolution, colour depth, sample rate, and bit depth.',
          'Compare lossy (MP3/JPEG) vs lossless (RLE/ZIP/PNG) compression.',
        ],
        keyTerms: [
          { term: 'Sample Rate', definition: 'Number of sound amplitude measurements taken per second, measured in Hertz (Hz).' },
          { term: 'Lossless Compression', definition: 'Reduces file size without discarding any original data (e.g., Run Length Encoding), essential for code and text.' },
        ],
        notes: [
          {
            heading: 'File Size Equations & Compression',
            summary: 'Never use lossy compression on source code, databases, or text documents—even 1 lost bit corrupts the file!',
            formula: {
              label: 'Image & Audio File Size (in bits)',
              expression: 'Image = Width × Height × Colour Depth  |  Audio = Sample Rate × Bit Depth × Duration (s)',
              example: '1000×800 image at 24-bit colour = 19,200,000 bits ÷ 8 ÷ 1024 ÷ 1024 ≈ 2.29 MiB.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_cs1_3', topicId: 'cs_1_2', category: 'Definition', front: 'Why is Unicode needed instead of 7-bit ASCII?', back: '7-bit ASCII only supports 128 English characters; Unicode uses 16–32 bits to encode global alphabets and emojis.' },
        ],
        questions: [
          {
            id: 'q_cs1_3', topicId: 'cs_1_2', unitId: 'cs_u1', difficulty: 'Core',
            question: 'Which compression method MUST be used when compressing executable program source code?',
            options: ['Lossy JPEG', 'Lossy MP3', 'Lossless compression', 'Sampling rate reduction'], correctIndex: 2,
            explanation: 'Source code cannot lose any characters or bytes; lossless compression restores the exact original file.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u2',
    number: 2,
    title: 'Architecture, Transmission & Security',
    description: 'Von Neumann CPU, Fetch-Decode-Execute, parity/checksum, TLS & cybersecurity.',
    topics: [
      {
        id: 'cs_2_1',
        unitId: 'cs_u2',
        code: 'CS2.1',
        title: 'Von Neumann Architecture & Logic Gates',
        subtitle: 'PC, MAR, MDR, CIR, ACC, buses, clock speed/cache & truth tables',
        estimatedMinutes: 16,
        learningObjectives: [
          'Trace the Fetch–Decode–Execute cycle using PC, MAR, MDR, CIR, and ACC.',
          'Explain how clock speed, core count, and cache size affect CPU performance.',
          'Complete truth tables for AND, OR, NOT, NAND, NOR, and XOR gates.',
        ],
        keyTerms: [
          { term: 'MAR (Memory Address Register)', definition: 'Holds the memory address of the next instruction or data to be fetched or written.' },
          { term: 'Cache Memory', definition: 'Small, ultra-fast volatile memory inside/near the CPU storing frequently accessed instructions.' },
        ],
        notes: [
          {
            heading: 'Inside the Fetch–Decode–Execute Cycle',
            summary: 'Address goes PC -> MAR -> Address Bus -> Memory; Instruction returns via Data Bus -> MDR -> CIR -> Control Unit.',
            points: [
              'PC holds address of next instruction; incremented by 1 once fetched.',
              'ALU executes arithmetic/logic and temporarily stores results in the Accumulator (ACC).',
              'Address Bus is unidirectional (CPU -> RAM); Data & Control Buses are bidirectional.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_cs2_1', topicId: 'cs_2_1', category: 'Definition', front: 'What is the role of the Program Counter (PC) in the CPU?', back: 'Stores the memory address of the NEXT instruction to be fetched.' },
          { id: 'fc_cs2_2', topicId: 'cs_2_1', category: 'Definition', front: 'Which bus is unidirectional from CPU to RAM?', back: 'The Address Bus.' },
        ],
        questions: [
          {
            id: 'q_cs2_1', topicId: 'cs_2_1', unitId: 'cs_u2', difficulty: 'Core',
            question: 'Which logic gate outputs 1 ONLY when its two inputs are different (one 1 and one 0)?',
            options: ['AND', 'OR', 'XOR', 'NAND'], correctIndex: 2,
            explanation: 'XOR (Exclusive OR) outputs 1 when inputs differ and 0 when both inputs are identical.', marks: 1,
          },
          {
            id: 'q_cs2_2', topicId: 'cs_2_1', unitId: 'cs_u2', difficulty: 'Extended',
            question: 'Which CPU register temporarily stores the instruction currently being decoded by the Control Unit?',
            options: ['Program Counter (PC)', 'Current Instruction Register (CIR)', 'Accumulator (ACC)', 'ALU'], correctIndex: 1,
            explanation: 'Once fetched from RAM via MDR, the instruction is copied into CIR for decoding.', marks: 2,
          },
        ],
      },
      {
        id: 'cs_2_2',
        unitId: 'cs_u2',
        code: 'CS2.2',
        title: 'Data Transmission, Error Checking & Encryption',
        subtitle: 'Serial vs parallel, packet switching, parity/ARQ/checksums & symmetric vs asymmetric encryption',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare serial vs parallel transmission (skew, crosstalk) and simplex/half-duplex/full-duplex.',
          'Explain how parity bits, checksums, echo checks, and ARQ detect transmission errors.',
          'Compare symmetric (shared key) vs asymmetric (public/private key) encryption.',
        ],
        keyTerms: [
          { term: 'Skew', definition: 'In parallel transmission, bits sent along separate wires arrive out of sync over long distances.' },
          { term: 'Asymmetric Encryption', definition: 'Uses a public key (freely shared) to encrypt data and a mathematically linked private key (kept secret) to decrypt.' },
        ],
        notes: [
          {
            heading: 'Why USB Uses Serial & Packet Switching',
            summary: 'Serial transmission avoids signal skew and crosstalk over longer cables, making USB faster and cheaper than old parallel cables.',
          },
        ],
        flashcards: [
          { id: 'fc_cs2_3', topicId: 'cs_2_2', category: 'Definition', front: 'Why can even parity miss a 2-bit transmission error?', back: 'If two bits flip simultaneously (e.g., 00 -> 11), the total count of 1s stays even, so parity appears valid.' },
        ],
        questions: [
          {
            id: 'q_cs2_3', topicId: 'cs_2_2', unitId: 'cs_u2', difficulty: 'Extended',
            question: 'In asymmetric encryption, if Alice wants to send a confidential message to Bob, which key does Alice encrypt it with?',
            options: ['Alice’s private key', 'Bob’s public key', 'Bob’s private key', 'Alice’s MAC address'], correctIndex: 1,
            explanation: 'Alice encrypts with Bob’s public key so ONLY Bob’s matching private key can decrypt it.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u3',
    number: 3,
    title: 'Algorithms, Pseudocode & Trace Tables',
    description: 'Linear/binary search, bubble sort, validation, trace tables & standard algorithms.',
    topics: [
      {
        id: 'cs_3_1',
        unitId: 'cs_u3',
        code: 'CS3.1',
        title: 'Searching, Sorting & Trace Tables',
        subtitle: 'Linear vs binary search, bubble sort passes, validation vs verification',
        estimatedMinutes: 16,
        learningObjectives: [
          'Trace algorithms step by step using trace tables and spot logic errors.',
          'Compare linear search vs binary search (requires sorted array).',
          'Explain how bubble sort swaps adjacent out-of-order elements across passes.',
        ],
        keyTerms: [
          { term: 'Binary Search', definition: 'Efficient search dividing a sorted list in half each step.' },
          { term: 'Range Check', definition: 'Validation check confirming numeric input lies between an upper and lower limit.' },
        ],
        notes: [
          {
            heading: 'Searching & Sorting Rules',
            summary: 'Never forget that Binary Search ONLY works if the array is already sorted! Linear search works on any list.',
          },
        ],
        flashcards: [
          { id: 'fc_cs3_1', topicId: 'cs_3_1', category: 'Definition', front: 'Validation vs Verification — what is the difference?', back: 'Validation checks data is reasonable/sensible (range/length check); Verification checks data was copied accurately (double entry).' },
        ],
        questions: [
          {
            id: 'q_cs3_1', topicId: 'cs_3_1', unitId: 'cs_u3', difficulty: 'Core',
            question: 'Which precondition is mandatory before running a Binary Search on a list?',
            options: ['The list must contain strings only', 'The list must be sorted in order', 'The list must have at least 100 items', 'The list must contain unique primes'], correctIndex: 1,
            explanation: 'Binary search relies on comparing the middle item and discarding half the list, which only works on sorted data.', marks: 1,
          },
          {
            id: 'q_cs3_2', topicId: 'cs_3_1', unitId: 'cs_u3', difficulty: 'Extended',
            question: 'Which loop structure in pseudocode ALWAYS executes its body at least once before checking the condition?',
            options: ['FOR ... NEXT', 'WHILE ... DO', 'REPEAT ... UNTIL', 'IF ... THEN'], correctIndex: 2,
            explanation: 'REPEAT ... UNTIL tests its exit condition at the bottom of the loop (post-condition).', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'cs_u4',
    number: 4,
    title: 'Programming Concepts & SQL Databases',
    description: '1D/2D arrays, functions vs procedures, file handling, Boolean logic & SQL queries.',
    topics: [
      {
        id: 'cs_4_1',
        unitId: 'cs_u4',
        code: 'CS4.1',
        title: 'Arrays, Subroutines & SQL Queries',
        subtitle: 'Procedures vs functions, local/global scope, 1D/2D arrays & SQL SELECT/WHERE',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish procedures (perform an action) from functions (return a value).',
          'Explain why local variables and subroutines make code modular and easier to debug.',
          'Write SQL SELECT ... FROM ... WHERE ... ORDER BY queries accurately.',
        ],
        keyTerms: [
          { term: 'Function', definition: 'A reusable named subroutine that accepts parameters and returns a value to the caller.' },
          { term: 'Primary Key (SQL)', definition: 'Unique non-null attribute identifying each row in a relational table.' },
        ],
        notes: [
          {
            heading: 'SQL Query Template & Modularity',
            summary: 'In Paper 2 SQL questions, use exact field names and single quotes around text criteria.',
            formula: {
              label: 'SQL Query Syntax',
              expression: 'SELECT Field1, Field2 FROM TableName WHERE Condition ORDER BY Field1 DESC;',
              example: "SELECT Name, Score FROM Students WHERE House = 'Red' AND Score >= 80 ORDER BY Score DESC;",
            },
          },
        ],
        flashcards: [
          { id: 'fc_cs4_1', topicId: 'cs_4_1', category: 'Definition', front: 'How does a Function differ from a Procedure?', back: 'A function returns a value back to the calling expression; a procedure executes a task without returning a value.' },
        ],
        questions: [
          {
            id: 'q_cs4_1', topicId: 'cs_4_1', unitId: 'cs_u4', difficulty: 'Core',
            question: 'Which SQL keyword sorts query results from highest to lowest?',
            options: ['SORT HIGH', 'ORDER BY ... DESC', 'GROUP BY ... TOP', 'WHERE ... MAX'], correctIndex: 1,
            explanation: 'ORDER BY ColumnName DESC arranges records in descending order.', marks: 1,
          },
          {
            id: 'q_cs4_2', topicId: 'cs_4_1', unitId: 'cs_u4', difficulty: 'Extended',
            question: 'What is the benefit of declaring variables locally inside a function rather than globally?',
            options: [
              'Local variables stay in RAM forever',
              'Prevents accidental modification by unrelated subroutines and makes the function self-contained',
              'Local variables run 100x faster on GPUs',
              'Global variables cannot hold integers',
            ],
            correctIndex: 1,
            explanation: 'Local scope encapsulates state so subroutines can be tested and reused without unintended side effects.',
            marks: 2,
          },
        ],
      },
    ],
  },
];

export const ECONOMICS_UNITS: SyllabusUnit[] = [
  {
    id: 'econ_u1',
    number: 1,
    title: 'The Basic Economic Problem & Allocation',
    description: 'Scarcity, opportunity cost, factors of production, PPF curves & economic systems.',
    topics: [
      {
        id: 'econ_1_1',
        unitId: 'econ_u1',
        code: 'EC1.1',
        title: 'Scarcity, Opportunity Cost & PPF',
        subtitle: 'Finite resources vs unlimited wants, CELL factors & outward/inward PPF shifts',
        estimatedMinutes: 14,
        learningObjectives: [
          'Define the economic problem and calculate opportunity cost from choices.',
          'Identify the 4 factors of production and their rewards (CELL: Capital, Enterprise, Land, Labour).',
          'Interpret movements along vs shifts of a Production Possibility Curve (PPC/PPF).',
        ],
        keyTerms: [
          { term: 'Opportunity Cost', definition: 'The next best alternative forgone when making an economic choice.' },
          { term: 'PPF (Production Possibility Frontier)', definition: 'Curve showing maximum combinations of two goods an economy can produce with full employment of current resources.' },
        ],
        notes: [
          {
            heading: 'Moving Along vs Shifting the PPF',
            summary: 'Unemployment puts the economy INSIDE the PPF; better technology or extra skilled workers shifts the entire PPF OUTWARD.',
          },
        ],
        flashcards: [
          { id: 'fc_ec1_1', topicId: 'econ_1_1', category: 'Definition', front: 'Name the 4 factors of production and their rewards.', back: 'Land -> Rent; Labour -> Wages; Capital -> Interest; Enterprise -> Profit.' },
        ],
        questions: [
          {
            id: 'q_ec1_1', topicId: 'econ_1_1', unitId: 'econ_u1', difficulty: 'Core',
            question: 'If a government spends $50m building a hospital instead of a new highway, what is the opportunity cost of the hospital?',
            options: ['$50m in cash', 'The highway that could not be built', 'Doctors’ salaries', 'Future tax revenue'], correctIndex: 1,
            explanation: 'Opportunity cost is the next best real alternative given up—here, the highway.', marks: 1,
          },
          {
            id: 'q_ec1_2', topicId: 'econ_1_1', unitId: 'econ_u1', difficulty: 'Extended',
            question: 'Which event causes an economy’s entire Production Possibility Frontier (PPF) to shift outward?',
            options: [
              'A fall in cyclical unemployment',
              'Widespread AI & robotics investment raising productivity',
              'Consumers buying more food than cars',
              'A severe earthquake',
            ],
            correctIndex: 1,
            explanation: 'Productivity-enhancing capital investment expands long-run productive potential, shifting the PPF outward.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u2',
    number: 2,
    title: 'Supply, Demand, Elasticity & Market Failure',
    description: 'Price determination, PED/PES calculations, externalities, public goods & taxes/subsidies.',
    topics: [
      {
        id: 'econ_2_1',
        unitId: 'econ_u2',
        code: 'EC2.1',
        title: 'Demand, Supply & Elasticity (PED/PES)',
        subtitle: 'Equilibrium price shifts, PED revenue rule & determinants of elasticity',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish movements along a curve (price changes) from shifts of a curve (non-price factors).',
          'Calculate PED = %ΔQd / %ΔP and evaluate total revenue impacts.',
        ],
        keyTerms: [
          { term: 'Price Elasticity of Demand (PED)', definition: 'Measures responsiveness of quantity demanded to a change in price (%ΔQd ÷ %ΔP).' },
          { term: 'Price Elasticity of Supply (PES)', definition: 'Responsiveness of quantity supplied to a change in price (%ΔQs ÷ %ΔP).' },
        ],
        notes: [
          {
            heading: 'Demand & Supply Shifts vs Elasticity',
            summary: 'Price changes move along existing curves; income, tastes, costs, and taxes shift the entire curve left or right.',
            formula: {
              label: 'PED & PES Formulas',
              expression: 'PED = % Change in Quantity Demanded ÷ % Change in Price',
              example: 'Price rises +10%, demand falls −25% -> PED = −2.5 (price elastic, |PED| > 1).',
            },
          },
        ],
        flashcards: [
          { id: 'fc_ec2_1', topicId: 'econ_2_1', category: 'Formula', front: 'If |PED| < 1 (inelastic), how does raising price affect total revenue?', back: 'Total revenue INCREASES because percentage fall in quantity is smaller than percentage rise in price.' },
        ],
        questions: [
          {
            id: 'q_ec2_1', topicId: 'econ_2_1', unitId: 'econ_u2', difficulty: 'Extended',
            question: 'A 10% fall in price causes quantity demanded to rise by 4%. What is the PED?',
            options: ['−0.4 (inelastic)', '−2.5 (elastic)', '−4.0 (elastic)', '−0.25 (inelastic)'], correctIndex: 0,
            explanation: 'PED = (+4%) ÷ (−10%) = −0.4. Since |−0.4| < 1, demand is price inelastic.', marks: 2,
          },
          {
            id: 'q_ec2_2', topicId: 'econ_2_1', unitId: 'econ_u2', difficulty: 'Core',
            question: 'Which event shifts the Supply curve for wheat to the LEFT?',
            options: [
              'A fall in consumer income',
              'A severe drought destroying 30% of harvests',
              'New automated harvesters cutting farming costs',
              'A rise in the price of wheat',
            ],
            correctIndex: 1,
            explanation: 'Bad weather reduces production capacity at every price, shifting supply left.',
            marks: 1,
          },
        ],
      },
      {
        id: 'econ_2_2',
        unitId: 'econ_u2',
        code: 'EC2.2',
        title: 'Market Failure & Government Intervention',
        subtitle: 'Externalities, merit/demerit goods, public goods, taxes, subsidies & price controls',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish private costs/benefits from external and social costs/benefits.',
          'Evaluate indirect taxes, subsidies, maximum/minimum prices, and regulation.',
        ],
        keyTerms: [
          { term: 'Merit Good', definition: 'A good creating positive externalities that consumers under-consume if left solely to the free market (e.g., vaccines).' },
          { term: 'Public Good', definition: 'A good that is non-excludable and non-rivalrous (e.g., street lighting, national defence), causing free-rider market failure.' },
        ],
        notes: [
          {
            heading: 'Correcting Externalities',
            summary: 'Indirect taxes internalise negative externalities (carbon, tobacco); subsidies expand consumption of merit goods (solar, education).',
          },
        ],
        flashcards: [
          { id: 'fc_ec2_2', topicId: 'econ_2_2', category: 'Application', front: 'How does an indirect tax on cigarettes correct market failure?', back: 'Shifts supply left (upward), raising price to discourage overconsumption and internalise healthcare external costs.' },
        ],
        questions: [
          {
            id: 'q_ec2_3', topicId: 'econ_2_2', unitId: 'econ_u2', difficulty: 'Extended',
            question: 'Why will private profit-making firms refuse to supply street lighting to a town without government funding?',
            options: [
              'Street lights have positive marginal cost per passer-by',
              'It is non-excludable and non-rivalrous, allowing free-riders who will not pay',
              'Electricity cannot be taxed',
              'It is a demerit good',
            ],
            correctIndex: 1,
            explanation: 'Because non-payers cannot be excluded from street light benefits, firms cannot charge users directly.',
            marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u3',
    number: 3,
    title: 'Microeconomic Decision Makers',
    description: 'Money & banking, labour markets, trade unions, economies of scale & market structures.',
    topics: [
      {
        id: 'econ_3_1',
        unitId: 'econ_u3',
        code: 'EC3.1',
        title: 'Labour Markets, Economies of Scale & Competition',
        subtitle: 'Wage differentials, internal/external economies of scale & monopoly vs competition',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain wage vs non-wage factors influencing occupational choice.',
          'Distinguish internal economies of scale (purchasing, technical, financial) from diseconomies.',
          'Evaluate monopoly power vs competitive markets for consumers.',
        ],
        keyTerms: [
          { term: 'Economies of Scale', definition: 'Reductions in average total cost per unit as a firm expands its scale of production.' },
          { term: 'Monopoly', definition: 'Market structure dominated by a single firm (or >25% share) with high barriers to entry.' },
        ],
        notes: [
          {
            heading: 'Economies vs Diseconomies of Scale',
            summary: 'Growing too large causes communication breakdowns, coordination delays, and worker alienation—pushing average costs UP.',
          },
        ],
        flashcards: [
          { id: 'fc_ec3_1', topicId: 'econ_3_1', category: 'Definition', front: 'Give three examples of Internal Economies of Scale.', back: 'Bulk-buying discounts (purchasing), specialised machinery (technical), and cheaper bank loans (financial).' },
        ],
        questions: [
          {
            id: 'q_ec3_1', topicId: 'econ_3_1', unitId: 'econ_u3', difficulty: 'Core',
            question: 'When a supermarket chain negotiates lower unit prices from suppliers by ordering huge volumes, what is this called?',
            options: ['Diseconomy of scale', 'Purchasing economy of scale', 'Risk-bearing diseconomy', 'Price discrimination'], correctIndex: 1,
            explanation: 'Bulk-buying discounts lower average unit cost as output expands (purchasing economy of scale).', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'econ_u4',
    number: 4,
    title: 'Macroeconomics & Global Trade',
    description: 'Fiscal/monetary/supply-side policies, inflation, unemployment, exchange rates & current account.',
    topics: [
      {
        id: 'econ_4_1',
        unitId: 'econ_u4',
        code: 'EC4.1',
        title: 'Macroeconomic Policy, Inflation & Growth',
        subtitle: 'Demand-pull vs cost-push inflation, fiscal vs monetary vs supply-side policies',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare demand-pull vs cost-push inflation.',
          'Evaluate fiscal, monetary, and supply-side policies to boost growth without inflation.',
        ],
        keyTerms: [
          { term: 'Demand-Pull Inflation', definition: 'Rising general price levels caused by excessive aggregate demand outstripping productive capacity.' },
          { term: 'Supply-Side Policy', definition: 'Policies improving long-run productive potential (e.g., education, infrastructure, deregulation).' },
        ],
        notes: [
          {
            heading: 'Policy Conflicts & Inflation Control',
            summary: 'Cutting interest rates boosts GDP and lowers unemployment, but risks demand-pull inflation and currency depreciation.',
          },
        ],
        flashcards: [
          { id: 'fc_ec4_1', topicId: 'econ_4_1', category: 'Evaluation', front: 'Why are Supply-Side Policies effective against inflation long term?', back: 'They expand aggregate supply (productive capacity), allowing growth without pushing up prices.' },
        ],
        questions: [
          {
            id: 'q_ec4_1', topicId: 'econ_4_1', unitId: 'econ_u4', difficulty: 'Extended',
            question: 'Which policy tool represents expansionary Fiscal Policy?',
            options: [
              'Raising central bank interest rates',
              'Cutting income tax and increasing government infrastructure spending',
              'Appreciating the exchange rate',
              'Imposing higher tariffs only',
            ],
            correctIndex: 1,
            explanation: 'Fiscal policy uses government taxation and public spending; lowering taxes and raising spending boosts aggregate demand.',
            marks: 2,
          },
        ],
      },
      {
        id: 'econ_4_2',
        unitId: 'econ_u4',
        code: 'EC4.2',
        title: 'Exchange Rates, Tariffs & Current Account',
        subtitle: 'Appreciation vs depreciation, WPIDEC rule, protectionism & balance of payments',
        estimatedMinutes: 14,
        learningObjectives: [
          'Predict how exchange rate appreciation/depreciation affects export and import prices (SPICED / WPIDEC).',
          'Evaluate tariffs and quotas vs free trade.',
        ],
        keyTerms: [
          { term: 'Currency Depreciation', definition: 'A fall in the value of a currency against others under a floating exchange rate, making exports cheaper and imports dearer.' },
          { term: 'Tariff', definition: 'A tax placed on imported goods to raise their price and protect domestic producers.' },
        ],
        notes: [
          {
            heading: 'SPICED Rule for Exchange Rates',
            summary: 'Strong Pound = Imports Cheaper, Exports Dearer (worsens trade balance if demand for exports is price elastic).',
          },
        ],
        flashcards: [
          { id: 'fc_ec4_2', topicId: 'econ_4_2', category: 'Application', front: 'What does a depreciation of the domestic currency do to export prices abroad?', back: 'Makes exports cheaper for foreign buyers and imports more expensive domestically (WPIDEC).' },
        ],
        questions: [
          {
            id: 'q_ec4_2', topicId: 'econ_4_2', unitId: 'econ_u4', difficulty: 'Extended',
            question: 'If a country’s currency appreciates sharply, what is the likely effect on its exporters and importers?',
            options: [
              'Exports become cheaper and imports become dearer',
              'Exports become dearer abroad (less competitive) while imported raw materials become cheaper',
              'Both exports and imports stop completely',
              'Inflation accelerates immediately',
            ],
            correctIndex: 1,
            explanation: 'SPICED: Stronger currency -> Imports Cheaper, Exports Dearer.',
            marks: 2,
          },
        ],
      },
    ],
  },
];
