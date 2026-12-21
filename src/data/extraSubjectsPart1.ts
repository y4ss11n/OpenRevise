import type { SyllabusUnit } from '../types/study';

export const ADD_MATHS_UNITS: SyllabusUnit[] = [
  {
    id: 'am_u1',
    number: 1,
    title: 'Functions, Quadratics & Polynomials',
    description: 'Domain & range, composite/inverse functions, discriminant conditions & factor theorem.',
    topics: [
      {
        id: 'am_1_1',
        unitId: 'am_u1',
        code: 'AM1',
        title: 'Functions, Discriminants & Factor Theorem',
        subtitle: 'One-to-one mappings, k-conditions on b²−4ac, and cubic factorisation',
        estimatedMinutes: 16,
        learningObjectives: [
          'Find the domain and range of composite and inverse functions.',
          'Use b² − 4ac > 0, = 0, and < 0 to solve parameter inequalities for tangent lines and roots.',
          'Apply the Remainder and Factor Theorems to factorise cubic polynomials.',
        ],
        keyTerms: [
          { term: 'One-to-one Function', definition: 'A function where every output in the range corresponds to exactly one input, required for an inverse f⁻¹ to exist.' },
          { term: 'Factor Theorem', definition: '(x − a) is a factor of polynomial P(x) if and only if P(a) = 0.' },
        ],
        notes: [
          {
            heading: 'Discriminant Conditions & Inverse Symmetry',
            summary: 'The domain of f⁻¹(x) equals the range of f(x), and graphically f⁻¹(x) is the reflection of f(x) across the line y = x.',
            formula: {
              label: 'Discriminant Inequality for Real Roots',
              expression: 'b² − 4ac > 0 (2 distinct roots), = 0 (equal/tangent), < 0 (no real roots)',
              example: 'Line y = kx intersects curve y = x² + 4 when x² − kx + 4 = 0 has k² − 16 ≥ 0 -> |k| ≥ 4.',
            },
            examinerTip: 'When sketching modulus graphs y = |f(x)|, reflect the portion below the x-axis cleanly upwards and label intercepts.',
          },
        ],
        flashcards: [
          { id: 'fc_am1_1', topicId: 'am_1_1', category: 'Definition', front: 'When does an inverse function f⁻¹(x) exist?', back: 'Only when f(x) is a one-to-one function over its restricted domain.' },
          { id: 'fc_am1_2', topicId: 'am_1_1', category: 'Formula', front: 'If (2x − 1) is a factor of P(x), what must equal zero?', back: 'P(1/2) = 0.' },
        ],
        questions: [
          {
            id: 'q_am1_1', topicId: 'am_1_1', unitId: 'am_u1', difficulty: 'Extended',
            question: 'For what values of k does x² + kx + 9 = 0 have no real roots?',
            options: ['k < −6 or k > 6', '−6 < k < 6', 'k = ±6', 'k > 9'], correctIndex: 1,
            explanation: 'No real roots requires b² − 4ac < 0 -> k² − 36 < 0 -> −6 < k < 6.', marks: 2,
          },
          {
            id: 'q_am1_2', topicId: 'am_1_1', unitId: 'am_u1', difficulty: 'Extended',
            question: 'What is the remainder when P(x) = 2x³ − 3x² + 4x − 5 is divided by (x − 2)?',
            options: ['7', '11', '−1', '19'], correctIndex: 0,
            explanation: 'P(2) = 2(8) − 3(4) + 4(2) − 5 = 16 − 12 + 8 − 5 = 7.', marks: 2,
          },
          {
            id: 'q_am1_3', topicId: 'am_1_1', unitId: 'am_u1', difficulty: 'Core',
            question: 'If f(x) = eˣ + 2 for real x, what is the domain of f⁻¹(x)?',
            options: ['x > 0', 'x > 2', 'x ≥ 2', 'All real x'], correctIndex: 1,
            explanation: 'Since eˣ > 0, the range of f(x) is y > 2, so the domain of f⁻¹(x) is x > 2.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'am_u2',
    number: 2,
    title: 'Logarithms, Circular Measure & Permutations',
    description: 'Laws of logarithms, radian arc/sector areas, binomial theorem & nPr / nCr.',
    topics: [
      {
        id: 'am_2_1',
        unitId: 'am_u2',
        code: 'AM2',
        title: 'Logarithms, Radians & Counting Principles',
        subtitle: 'Solving exponential equations, arc length s = rθ, and nCr vs nPr',
        estimatedMinutes: 16,
        learningObjectives: [
          'Use product, quotient, power, and change-of-base laws of logarithms.',
          'Compute arc length and sector area accurately in radians.',
          'Distinguish permutations (order matters) from combinations (order does not matter).',
        ],
        keyTerms: [
          { term: 'Radian', definition: 'Angle subtended at the centre of a circle by an arc equal in length to the radius (π rad = 180°).' },
          { term: 'Permutation (ⁿPᵣ)', definition: 'Number of ordered arrangements of r items selected from n distinct items.' },
        ],
        notes: [
          {
            heading: 'Radian Sector Area & Logarithm Rules',
            summary: 'Always verify calculator angle mode (RAD vs DEG) before evaluating trigonometric ratios inside circular measure problems.',
            formula: {
              label: 'Arc Length & Sector Area',
              expression: 's = rθ   and   A = ½r²θ   (θ in radians)',
              example: 'Radius 8 cm, angle 1.2 rad -> Arc = 9.6 cm, Area = 0.5 × 64 × 1.2 = 38.4 cm².',
            },
            examinerTip: 'When solving log equations, substitute answers back into the original log arguments to reject invalid negative values.',
          },
        ],
        flashcards: [
          { id: 'fc_am2_1', topicId: 'am_2_1', category: 'Formula', front: 'What is logₐ(x) + logₐ(y) − 2logₐ(z)?', back: 'logₐ(xy / z²).' },
          { id: 'fc_am2_2', topicId: 'am_2_1', category: 'Formula', front: 'Area of a triangle with sides a, b and included angle θ?', back: '½ab sin θ.' },
        ],
        questions: [
          {
            id: 'q_am2_1', topicId: 'am_2_1', unitId: 'am_u2', difficulty: 'Extended',
            question: 'A sector of radius 10 cm has perimeter 32 cm. What is its area?',
            options: ['60 cm²', '120 cm²', '32 cm²', '50 cm²'], correctIndex: 0,
            explanation: 'Perimeter = 2r + rθ -> 20 + 10θ = 32 -> θ = 1.2 rad. Area = ½(10²)(1.2) = 60 cm².', marks: 3,
          },
          {
            id: 'q_am2_2', topicId: 'am_2_1', unitId: 'am_u2', difficulty: 'Core',
            question: 'Solve log₂(x − 1) = 4.',
            options: ['x = 9', 'x = 15', 'x = 17', 'x = 8'], correctIndex: 2,
            explanation: 'x − 1 = 2⁴ = 16 -> x = 17.', marks: 2,
          },
          {
            id: 'q_am2_3', topicId: 'am_2_1', unitId: 'am_u2', difficulty: 'Extended',
            question: 'How many 4-person committees can be chosen from 9 students?',
            options: ['36', '126', '3024', '6561'], correctIndex: 1,
            explanation: 'Order does not matter, so ⁹C₄ = (9×8×7×6)/(4×3×2×1) = 126.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'am_u3',
    number: 3,
    title: 'Differentiation, Integration & Kinematics',
    description: 'Product/quotient/chain rules, tangents, area under curves & motion equations.',
    topics: [
      {
        id: 'am_3_1',
        unitId: 'am_u3',
        code: 'AM3',
        title: 'Calculus Rules & Particle Kinematics',
        subtitle: 'Chain rule, stationary points, definite integrals & v = ds/dt',
        estimatedMinutes: 18,
        learningObjectives: [
          'Differentiate composite, exponential, logarithmic, and trigonometric functions.',
          'Find equations of tangents, normals, and classify stationary points using d²y/dx².',
          'Integrate to find areas and connect displacement, velocity, and acceleration.',
        ],
        keyTerms: [
          { term: 'Normal Line', definition: 'Line perpendicular to the tangent at a point; gradient m_normal = −1 / m_tangent.' },
          { term: 'Instantaneous Rest', definition: 'Moment when velocity v = ds/dt = 0.' },
        ],
        notes: [
          {
            heading: 'Differentiation & Kinematics Link',
            summary: 'Differentiate displacement s to obtain velocity v, and differentiate v to obtain acceleration a. Reverse by integrating and solving for + c.',
            formula: {
              label: 'Kinematics Calculus Chain',
              expression: 'v = ds/dt,   a = dv/dt = d²s/dt²',
              example: 'If v = 6t − 2t², particle is at rest when 2t(3 − t) = 0 -> t = 0 or t = 3 s.',
            },
            examinerTip: 'Never forget "+ c" on indefinite integrals, especially when finding s(t) from v(t) with initial conditions.',
          },
        ],
        flashcards: [
          { id: 'fc_am3_1', topicId: 'am_3_1', category: 'Formula', front: 'What is d/dx [ln(3x + 1)]?', back: '3 / (3x + 1).' },
          { id: 'fc_am3_2', topicId: 'am_3_1', category: 'Formula', front: 'What is ∫ e^(4x) dx?', back: '¼ e^(4x) + c.' },
        ],
        questions: [
          {
            id: 'q_am3_1', topicId: 'am_3_1', unitId: 'am_u3', difficulty: 'Extended',
            question: 'What is dy/dx for y = sin(5x)?',
            options: ['5 cos(5x)', 'cos(5x)', '−5 cos(5x)', '⅕ cos(5x)'], correctIndex: 0,
            explanation: 'By the chain rule, d/dx[sin(5x)] = cos(5x) × 5 = 5 cos(5x).', marks: 2,
          },
          {
            id: 'q_am3_2', topicId: 'am_3_1', unitId: 'am_u3', difficulty: 'Extended',
            question: 'A curve has dy/dx = 4 at (2, 3). What is the gradient of the normal at that point?',
            options: ['4', '−4', '1/4', '−1/4'], correctIndex: 3,
            explanation: 'Perpendicular gradients multiply to −1: m_normal = −1/4.', marks: 2,
          },
          {
            id: 'q_am3_3', topicId: 'am_3_1', unitId: 'am_u3', difficulty: 'Extended',
            question: 'Evaluate ∫₁³ 2x dx.',
            options: ['4', '8', '9', '6'], correctIndex: 1,
            explanation: '[x²]₁³ = 3² − 1² = 9 − 1 = 8.', marks: 2,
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
    title: 'Reading & Note-Making',
    description: 'Skimming, scanning, explicit detail extraction, and structured note headings.',
    topics: [
      {
        id: 'esl_1_1',
        unitId: 'esl_u1',
        code: 'ESL1',
        title: 'Skimming, Scanning & Note-Making',
        subtitle: 'Selecting exact details under headings without repeating points',
        estimatedMinutes: 12,
        learningObjectives: [
          'Scan articles rapidly for names, figures, reasons, and constraints.',
          'Write concise bullet points under exam-specified headings in Note-Making tasks.',
          'Avoid repeating the same point across two different headings.',
        ],
        keyTerms: [
          { term: 'Scanning', definition: 'Reading quickly to locate specific facts, numbers, or keywords in a passage.' },
          { term: 'Content Point', definition: 'One distinct factual idea credited on the mark scheme.' },
        ],
        notes: [
          {
            heading: 'Mastering Exercise 1 & Note-Making',
            summary: 'Read the question stem carefully to check units, quantities, or plural requirements ("Give two reasons..."). In Note-Making, stick strictly to facts present in the text.',
            points: [
              'Put only ONE distinct idea per bullet line in Note-Making.',
              'Do not waste words copying full introductory sentences.',
              'Check whether the question asks for a cause, consequence, advantage, or limitation.',
            ],
            examinerTip: 'If you write two points inside a single bullet when the rubric asks for three bullets, examiners still credit both only if space clearly separates them—keep each point cleanly on its own line.',
          },
        ],
        flashcards: [
          { id: 'fc_esl1_1', topicId: 'esl_1_1', category: 'Application', front: 'Should you include personal opinions in an ESL Note-Making task?', back: 'No—only extract factual points directly from the passage.' },
          { id: 'fc_esl1_2', topicId: 'esl_1_1', category: 'Evaluation', front: 'Why do students lose easy marks in short-answer comprehension?', back: 'Writing vague answers that omit units, specific names, or qualifying details.' },
        ],
        questions: [
          {
            id: 'q_esl1_1', topicId: 'esl_1_1', unitId: 'esl_u1', difficulty: 'Core',
            question: 'When completing ESL Note-Making under two headings, what is best practice?',
            options: [
              'Write long paragraphs mixing both headings',
              'Place one distinct text-based point per bullet line under the relevant heading',
              'Add personal examples from outside the passage',
              'Repeat your strongest point under both headings',
            ],
            correctIndex: 1,
            explanation: 'Clean, concise, non-overlapping points placed under the exact heading ensure maximum content marks.', marks: 1,
          },
          {
            id: 'q_esl1_2', topicId: 'esl_1_1', unitId: 'esl_u1', difficulty: 'Core',
            question: 'Which reading technique is best for finding the exact opening year of a museum?',
            options: ['Scanning for digits/dates', 'Word-by-word translation', 'Predicting ending sentences', 'Evaluating tone'],
            correctIndex: 0,
            explanation: 'Scanning searches rapidly for visual markers such as numbers, capital letters, or dates.', marks: 1,
          },
          {
            id: 'q_esl1_3', topicId: 'esl_1_1', unitId: 'esl_u1', difficulty: 'Extended',
            question: 'In a multiple-matching task with four speakers (A–D), what prevents false matches?',
            options: [
              'Matching identical keywords without checking meaning',
              'Checking qualifiers like "formerly", "rarely", or "except" around keywords',
              'Guessing based on paragraph length',
              'Picking Speaker A only once',
            ],
            correctIndex: 1,
            explanation: 'Examiners include distractors with matching words whose meaning is negated by context.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'esl_u2',
    number: 2,
    title: 'Summary & Email Writing',
    description: 'Word limits, paraphrasing, register matching & informal/semi-formal emails.',
    topics: [
      {
        id: 'esl_2_1',
        unitId: 'esl_u2',
        code: 'ESL2',
        title: 'Summary Paraphrasing & Email Register',
        subtitle: 'Synthesising ideas in your own words within strict word counts',
        estimatedMinutes: 14,
        learningObjectives: [
          'Respect word-count bands so all content points remain within the marking boundary.',
          'Paraphrase source sentences using synonyms and clause restructuring.',
          'Use natural idiomatic openings and closings in informal emails to friends/family.',
        ],
        keyTerms: [
          { term: 'Paraphrasing', definition: 'Restating source ideas in your own grammatical structure and vocabulary without changing the meaning.' },
          { term: 'Register', definition: 'Match of tone and formality to the target reader (e.g., friend vs school principal).' },
        ],
        notes: [
          {
            heading: 'Summary & Email Checklist',
            summary: 'In ESL summaries, content points earn marks alongside language marks for cohesion and paraphrasing. In emails, cover every single bullet prompt equally.',
            points: [
              'Start the summary directly on topic—skip long scene-setting.',
              'Use linkers such as "Furthermore", "However", and "Consequently".',
              'In informal emails, use contractions ("I’m", "don’t") and warm closing phrases.',
            ],
            examinerTip: 'Never exceed the upper word limit significantly; examiners stop crediting content once you cross the cutoff.',
          },
        ],
        flashcards: [
          { id: 'fc_esl2_1', topicId: 'esl_2_1', category: 'Application', front: 'How should you handle 3 bullet points in an ESL email task?', back: 'Give roughly one developed paragraph to each bullet so none are underdeveloped.' },
          { id: 'fc_esl2_2', topicId: 'esl_2_1', category: 'Evaluation', front: 'Why should you avoid lifting whole sentences in a summary?', back: 'Lifting lowers language marks even if content points are correct.' },
        ],
        questions: [
          {
            id: 'q_esl2_1', topicId: 'esl_2_1', unitId: 'esl_u2', difficulty: 'Core',
            question: 'Which opening fits an informal email to a close friend?',
            options: [
              'To Whom It May Concern,',
              'Dear Sir or Madam,',
              'Hi Sam, How have you been?',
              'I am writing to formally complain about...',
            ],
            correctIndex: 2,
            explanation: 'An email to a friend requires a warm, conversational, informal register.', marks: 1,
          },
          {
            id: 'q_esl2_2', topicId: 'esl_2_1', unitId: 'esl_u2', difficulty: 'Extended',
            question: 'What earns top language marks in an ESL summary?',
            options: [
              'Copying vivid adjectives from the text',
              'Concise paraphrasing linked smoothly with cohesive devices',
              'Adding dialogue and rhetorical questions',
              'Exceeding the word limit by 60 words',
            ],
            correctIndex: 1,
            explanation: 'Own words, grammatical accuracy, and smooth cohesion earn full language marks.', marks: 2,
          },
          {
            id: 'q_esl2_3', topicId: 'esl_2_1', unitId: 'esl_u2', difficulty: 'Core',
            question: 'Before writing an email or article, what should you underline first?',
            options: [
              'Every pronoun in Exercise 1',
              'Audience, purpose, format, and all required bullet prompts',
              'The page number',
              'Only the word count',
            ],
            correctIndex: 1,
            explanation: 'Knowing audience, purpose, format, and all prompts prevents missing task requirements.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'esl_u3',
    number: 3,
    title: 'Articles, Reports & Listening Skills',
    description: 'Formal essays, school magazine articles, reviews & listening distractors.',
    topics: [
      {
        id: 'esl_3_1',
        unitId: 'esl_u3',
        code: 'ESL3',
        title: 'Articles, Reviews & Listening Strategy',
        subtitle: 'Balanced arguments, catchy titles & spotting speaker self-corrections',
        estimatedMinutes: 13,
        learningObjectives: [
          'Structure formal articles and reports with clear topic sentences and conclusions.',
          'Spot self-corrections ("actually, wait—") in Listening tracks.',
          'Check spelling and singular/plural agreement on Listening gap-fills.',
        ],
        keyTerms: [
          { term: 'Self-Correction Distractor', definition: 'When a speaker states one option and immediately corrects themselves with the real answer.' },
          { term: 'Topic Sentence', definition: 'Opening sentence of a paragraph stating its central argument clearly.' },
        ],
        notes: [
          {
            heading: 'Listening & Extended Article Mastery',
            summary: 'Speakers frequently mention two wrong prices, times, or dates before confirming the final one. Stay focused until the speaker finishes their turn.',
            examinerTip: 'In gap-fill Listening questions, read the words immediately before and after the blank to predict the exact part of speech (noun, adjective, number).',
          },
        ],
        flashcards: [
          { id: 'fc_esl3_1', topicId: 'esl_3_1', category: 'Application', front: 'What makes a strong magazine article introduction?', back: 'An engaging hook or rhetorical question followed by a clear thesis.' },
          { id: 'fc_esl3_2', topicId: 'esl_3_1', category: 'Evaluation', front: 'In Listening, if a speaker says "Let’s meet at 4—actually, make it 4:30", what is the answer?', back: '4:30 (always capture the corrected final decision).' },
        ],
        questions: [
          {
            id: 'q_esl3_1', topicId: 'esl_3_1', unitId: 'esl_u3', difficulty: 'Core',
            question: 'Which format normally uses subheadings like "Introduction", "Findings", and "Recommendations"?',
            options: ['Friendly email', 'Formal report', 'Diary entry', 'Poem'], correctIndex: 1,
            explanation: 'Reports use structured subheadings and an objective, formal tone.', marks: 1,
          },
          {
            id: 'q_esl3_2', topicId: 'esl_3_1', unitId: 'esl_u3', difficulty: 'Extended',
            question: 'During a Listening gap-fill "Bring a warm ____", which word fits grammatically?',
            options: ['quickly', 'jacket', 'swimming', 'brightly'], correctIndex: 1,
            explanation: '"A warm [singular countable noun]" requires a noun such as "jacket".', marks: 1,
          },
          {
            id: 'q_esl3_3', topicId: 'esl_3_1', unitId: 'esl_u3', difficulty: 'Extended',
            question: 'How should a balanced argumentative essay address the counter-argument?',
            options: [
              'Ignore it completely',
              'Acknowledge it fairly and rebut it with stronger reasoning',
              'Switch sides in the last sentence',
              'Copy the prompt word for word',
            ],
            correctIndex: 1,
            explanation: 'Acknowledging and rebutting an opposing viewpoint shows mature evaluative control.', marks: 2,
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
    title: 'Poetry & Poetic Devices',
    description: 'Form, metre, imagery, tone shifts (volta) & unseen poem annotation.',
    topics: [
      {
        id: 'lit_1_1',
        unitId: 'lit_u1',
        code: 'LIT1',
        title: 'Analysing Imagery, Form & Tone',
        subtitle: 'Enjambment, caesura, sibilance, metaphor & volta shifts',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain how poetic form (enjambment, caesura, stanza breaks) shapes meaning.',
          'Analyse connotation and sensory imagery rather than merely spotting devices.',
          'Track emotional or tonal shifts across a poem.',
        ],
        keyTerms: [
          { term: 'Enjambment', definition: 'A sentence continuing past the end of a poetic line without punctuation, creating momentum or overflow.' },
          { term: 'Volta', definition: 'A distinct turn or shift in mood, perspective, or argument within a poem.' },
        ],
        notes: [
          {
            heading: 'Zooming In on Writer’s Choices',
            summary: 'Never stop after naming a technique ("the poet uses a metaphor"). Explain what specific associations the word creates and how it makes the reader feel.',
            points: [
              'Word choice -> examine individual verbs and adjectives for connotations.',
              'Sound -> alliteration, sibilance (soft/sinister hiss), plosives (harsh p/b/t sounds).',
              'Structure -> check the opening and final line contrast.',
            ],
            examinerTip: 'Embed short quotations (1–4 words) directly into your analytical sentences rather than copying 4-line blocks.',
          },
        ],
        flashcards: [
          { id: 'fc_lit1_1', topicId: 'lit_1_1', category: 'Definition', front: 'What effect does a caesura often create?', back: 'A sudden pause mid-line that highlights shock, hesitation, or a change in thought.' },
          { id: 'fc_lit1_2', topicId: 'lit_1_1', category: 'Definition', front: 'What is sibilance?', back: 'Repetition of "s" or "sh" sounds creating a hushed, sinister, or soothing atmosphere.' },
        ],
        questions: [
          {
            id: 'q_lit1_1', topicId: 'lit_1_1', unitId: 'lit_u1', difficulty: 'Extended',
            question: 'What is the primary analytical flaw in "The poet uses a simile to make the poem more interesting"?',
            options: [
              'It fails to identify what is compared and analyse the specific emotional/visual effect',
              'Similes never appear in IGCSE poetry',
              'It should use a full-page quotation instead',
              'It ignores rhyme scheme',
            ],
            correctIndex: 0,
            explanation: 'Examiners penalise generic "makes it more interesting" claims; always explore specific connotations.', marks: 2,
          },
          {
            id: 'q_lit1_2', topicId: 'lit_1_1', unitId: 'lit_u1', difficulty: 'Core',
            question: 'Which term describes a mid-line pause created by punctuation like a full stop or dash?',
            options: ['Enjambment', 'Caesura', 'Stanza', 'Refrain'], correctIndex: 1,
            explanation: 'Caesura breaks the rhythmic flow mid-line with punctuation.', marks: 1,
          },
          {
            id: 'q_lit1_3', topicId: 'lit_1_1', unitId: 'lit_u1', difficulty: 'Extended',
            question: 'What does a "volta" signify in a sonnet or lyric poem?',
            options: [
              'The title of the anthology',
              'A turning point in thought, tone, or mood',
              'A repeated chorus',
              'An eight-syllable line',
            ],
            correctIndex: 1,
            explanation: 'The volta marks an emotional or argumentative pivot in the poem.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'lit_u2',
    number: 2,
    title: 'Prose Fiction & Narrative Craft',
    description: 'Narrative perspective, unreliable narrators, setting & characterisation.',
    topics: [
      {
        id: 'lit_2_1',
        unitId: 'lit_u2',
        code: 'LIT2',
        title: 'Perspective, Setting & Characterisation',
        subtitle: 'Pathetic fallacy, focalisation, dialogue & symbolism in novels',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish first-person intimacy/bias from third-person omniscient narration.',
          'Analyse how physical settings and weather mirror psychological tension.',
          'Show how character relationships develop from opening to climax.',
        ],
        keyTerms: [
          { term: 'Pathetic Fallacy', definition: 'Attributing human emotions to weather or landscape to reinforce mood.' },
          { term: 'Foreshadowing', definition: 'Subtle clues planted early in a narrative hinting at later conflict or tragedy.' },
        ],
        notes: [
          {
            heading: 'Tracking Character Arc & Setting',
            summary: 'Characters in IGCSE Literature are deliberate constructs used by the author to explore themes like class, power, prejudice, or ambition.',
            examinerTip: 'Refer to characters as deliberate authorial creations ("The writer presents...", "Through [Character], the novelist critiques...").',
          },
        ],
        flashcards: [
          { id: 'fc_lit2_1', topicId: 'lit_2_1', category: 'Definition', front: 'What is an unreliable narrator?', back: 'A narrator whose bias, naivety, or dishonesty makes the reader question their account.' },
          { id: 'fc_lit2_2', topicId: 'lit_2_1', category: 'Definition', front: 'How does pathetic fallacy assist an author?', back: 'Weather and surroundings externalise a character’s inner turmoil or foreshadow threat.' },
        ],
        questions: [
          {
            id: 'q_lit2_1', topicId: 'lit_2_1', unitId: 'lit_u2', difficulty: 'Core',
            question: 'Describing "an angry storm clawing at the windows" while characters argue is an example of:',
            options: ['Pathetic fallacy', 'Oxymoron', 'Iambic pentameter', 'Soliloquy'], correctIndex: 0,
            explanation: 'Using hostile weather to reflect human anger/tension is pathetic fallacy.', marks: 1,
          },
          {
            id: 'q_lit2_2', topicId: 'lit_2_1', unitId: 'lit_u2', difficulty: 'Extended',
            question: 'Why does a passage-based prose question reward tracking the opening vs ending of the extract?',
            options: [
              'It reveals tension growth, pacing, and structural shifts',
              'It fills word count quickly',
              'Only the final sentence is marked',
              'It avoids discussing character motives',
            ],
            correctIndex: 0,
            explanation: 'Top essays discuss both language choices and how atmosphere/tension develops across the extract.', marks: 2,
          },
          {
            id: 'q_lit2_3', topicId: 'lit_2_1', unitId: 'lit_u2', difficulty: 'Core',
            question: 'What is a "foil" character in prose or drama?',
            options: [
              'A villain who always survives',
              'A character whose traits contrast sharply to highlight qualities of the protagonist',
              'The author’s biography',
              'A minor background extra with no dialogue',
            ],
            correctIndex: 1,
            explanation: 'A foil sharpens the protagonist’s defining traits through deliberate contrast.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'lit_u3',
    number: 3,
    title: 'Drama & Stagecraft',
    description: 'Dramatic irony, stage directions, soliloquies, tension & audience response.',
    topics: [
      {
        id: 'lit_3_1',
        unitId: 'lit_u3',
        code: 'LIT3',
        title: 'Stagecraft, Dramatic Irony & Dialogue',
        subtitle: 'Treating set plays as live performances for an audience',
        estimatedMinutes: 14,
        learningObjectives: [
          'Refer to "the audience" rather than "the reader" when writing about drama.',
          'Analyse stage directions, lighting, props, silence, and entrances/exits.',
          'Explain how dramatic irony heightens suspense or tragedy.',
        ],
        keyTerms: [
          { term: 'Dramatic Irony', definition: 'When the audience knows crucial facts that characters onstage remain unaware of.' },
          { term: 'Soliloquy', definition: 'A speech delivered by a character alone onstage revealing inner thoughts to the audience.' },
        ],
        notes: [
          {
            heading: 'Writing About Plays as Theatre',
            summary: 'Playwrights communicate through what characters fail to say as much as through speeches: interruptions, dashes, stage directions, and lighting cues all carry dramatic weight.',
            examinerTip: 'Quote stage directions accurately alongside dialogue—they often reveal power shifts and unspoken anxiety.',
          },
        ],
        flashcards: [
          { id: 'fc_lit3_1', topicId: 'lit_3_1', category: 'Application', front: 'Who experiences a play—a "reader" or an "audience"?', back: 'Always refer to "the audience" to demonstrate awareness of drama as performance.' },
          { id: 'fc_lit3_2', topicId: 'lit_3_1', category: 'Definition', front: 'What is the difference between a monologue and a soliloquy?', back: 'A monologue can be spoken to other characters onstage; a soliloquy is spoken alone to the audience.' },
        ],
        questions: [
          {
            id: 'q_lit3_1', topicId: 'lit_3_1', unitId: 'lit_u3', difficulty: 'Core',
            question: 'When the audience knows a character is walking into a trap that the character believes is safe, this creates:',
            options: ['Dramatic irony', 'Anaphora', 'Blank verse', 'Alliteration'], correctIndex: 0,
            explanation: 'Superior audience knowledge creates dramatic irony and suspense.', marks: 1,
          },
          {
            id: 'q_lit3_2', topicId: 'lit_3_1', unitId: 'lit_u3', difficulty: 'Extended',
            question: 'Why might a playwright break dialogue with frequent dashes and "(Pause)" stage directions?',
            options: [
              'To save paper',
              'To convey hesitation, suppressed panic, or shifting power dynamics onstage',
              'Because the printer ran out of commas',
              'To signal the end of the play',
            ],
            correctIndex: 1,
            explanation: 'Fragmented syntax and pauses externalise tension and unease in performance.', marks: 2,
          },
          {
            id: 'q_lit3_3', topicId: 'lit_3_1', unitId: 'lit_u3', difficulty: 'Core',
            question: 'Which term refers to physical objects onstage (e.g., a letter, ring, or photograph) carrying symbolic meaning?',
            options: ['Stage props', 'Couplets', 'Narrators', 'Sonnets'], correctIndex: 0,
            explanation: 'Symbolic props focus audience attention visually on themes like betrayal or memory.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const COMBINED_SCIENCE_UNITS: SyllabusUnit[] = [
  {
    id: 'csc_u1',
    number: 1,
    title: 'Combined Biology Essentials',
    description: 'Cell transport, enzymes, photosynthesis, respiration & human gas exchange.',
    topics: [
      {
        id: 'csc_1_1',
        unitId: 'csc_u1',
        code: 'CS1',
        title: 'Cells, Enzymes & Transport Systems',
        subtitle: 'Diffusion, osmosis, active transport, photosynthesis & heart circulation',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare diffusion, osmosis, and active transport with energy requirements.',
          'Explain how temperature and pH affect enzyme active sites.',
          'Write balanced equations for photosynthesis and aerobic respiration.',
        ],
        keyTerms: [
          { term: 'Osmosis', definition: 'Net movement of water molecules from high water potential to low water potential through a partially permeable membrane.' },
          { term: 'Denaturation', definition: 'Irreversible shape change of an enzyme’s active site due to extreme heat or pH.' },
        ],
        notes: [
          {
            heading: 'Core Combined Science Biology',
            summary: 'Active transport differs from diffusion and osmosis because it moves particles against the concentration gradient using ATP energy from respiration.',
            formula: {
              label: 'Photosynthesis & Respiration',
              expression: '6CO₂ + 6H₂O ⇌ C₆H₁₂O₆ + 6O₂',
              example: 'Forward reaction (light + chlorophyll) = photosynthesis; reverse = aerobic respiration.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_csc1_1', topicId: 'csc_1_1', category: 'Definition', front: 'Which process moves mineral ions into root hair cells against a concentration gradient?', back: 'Active transport (requires energy from respiration).' },
          { id: 'fc_csc1_2', topicId: 'csc_1_1', category: 'Definition', front: 'Why are enzymes specific to one substrate?', back: 'Only the matching substrate fits the complementary shape of the enzyme’s active site.' },
        ],
        questions: [
          {
            id: 'q_csc1_1', topicId: 'csc_1_1', unitId: 'csc_u1', difficulty: 'Core',
            question: 'What happens to an enzyme heated far above its optimum temperature?',
            options: [
              'It freezes permanently',
              'Its active site denatures and loses its complementary shape',
              'It turns into glucose',
              'Rate keeps rising forever',
            ],
            correctIndex: 1,
            explanation: 'Excess thermal energy breaks bonds holding the protein structure, denaturing the active site.', marks: 2,
          },
          {
            id: 'q_csc1_2', topicId: 'csc_1_1', unitId: 'csc_u1', difficulty: 'Extended',
            question: 'Which blood vessel carries oxygenated blood from the lungs to the left atrium?',
            options: ['Vena cava', 'Pulmonary artery', 'Pulmonary vein', 'Aorta'], correctIndex: 2,
            explanation: 'The pulmonary vein returns oxygenated blood from the lungs to the left atrium.', marks: 2,
          },
          {
            id: 'q_csc1_3', topicId: 'csc_1_1', unitId: 'csc_u1', difficulty: 'Core',
            question: 'What happens to a plant cell placed in pure distilled water?',
            options: [
              'It bursts immediately',
              'Water enters by osmosis and the cell becomes turgid',
              'It shrinks and plasmolyses',
              'Water leaves by active transport',
            ],
            correctIndex: 1,
            explanation: 'Water enters down the water potential gradient; the rigid cellulose wall prevents bursting.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u2',
    number: 2,
    title: 'Combined Chemistry Essentials',
    description: 'Atomic bonding, acids & bases, rates of reaction, electrolysis & alkanes.',
    topics: [
      {
        id: 'csc_2_1',
        unitId: 'csc_u2',
        code: 'CS2',
        title: 'Bonding, Stoichiometry, Acids & Rates',
        subtitle: 'Ionic vs covalent bonding, pH scale, collision theory & reactivity series',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish ionic (electron transfer) from covalent (electron sharing) structures.',
          'Explain reaction rate increases via successful collision frequency.',
          'Predict displacement reactions using the reactivity series of metals.',
        ],
        keyTerms: [
          { term: 'Ionic Bond', definition: 'Strong electrostatic attraction between oppositely charged ions formed by electron transfer.' },
          { term: 'Catalyst', definition: 'A substance that speeds up a reaction by providing a lower activation energy pathway without being used up.' },
        ],
        notes: [
          {
            heading: 'Bonding & Reaction Rates',
            summary: 'Ionic compounds conduct electricity only when molten or dissolved (ions are free to move), whereas simple covalent molecules lack free charges and have low boiling points.',
            examinerTip: 'In rate questions, always mention "more frequent successful collisions per unit time", not just "faster particles".',
          },
        ],
        flashcards: [
          { id: 'fc_csc2_1', topicId: 'csc_2_1', category: 'Definition', front: 'Why do ionic crystals conduct electricity when dissolved in water?', back: 'Ions become free to move and carry charge.' },
          { id: 'fc_csc2_2', topicId: 'csc_2_1', category: 'Definition', front: 'What are the products of Acid + Metal Carbonate?', back: 'Salt + Water + Carbon Dioxide.' },
        ],
        questions: [
          {
            id: 'q_csc2_1', topicId: 'csc_2_1', unitId: 'csc_u2', difficulty: 'Core',
            question: 'Why does grinding marble chips into powder speed up reaction with hydrochloric acid?',
            options: [
              'It lowers temperature',
              'Surface area increases, raising collision frequency',
              'It changes the chemical formula of marble',
              'It removes acid molecules',
            ],
            correctIndex: 1,
            explanation: 'More exposed surface particles lead to more frequent successful collisions.', marks: 2,
          },
          {
            id: 'q_csc2_2', topicId: 'csc_2_1', unitId: 'csc_u2', difficulty: 'Extended',
            question: 'What gas is produced when magnesium reacts with dilute sulfuric acid?',
            options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'], correctIndex: 2,
            explanation: 'Reactive Metal + Acid -> Salt + Hydrogen gas (tested with a lighted splint squeaky pop).', marks: 1,
          },
          {
            id: 'q_csc2_3', topicId: 'csc_2_1', unitId: 'csc_u2', difficulty: 'Core',
            question: 'Which statement describes simple covalent molecules such as CH₄?',
            options: [
              'High melting point due to strong intermolecular forces',
              'Low melting point due to weak intermolecular forces between molecules',
              'Conducts electricity as a solid',
              'Made of a lattice of positive and negative ions',
            ],
            correctIndex: 1,
            explanation: 'Weak intermolecular forces require very little energy to overcome.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'csc_u3',
    number: 3,
    title: 'Combined Physics Essentials',
    description: 'Forces, energy transfers, waves, circuits & thermal conduction/convection.',
    topics: [
      {
        id: 'csc_3_1',
        unitId: 'csc_u3',
        code: 'CS3',
        title: 'Motion, Energy, Waves & Electricity',
        subtitle: 'F = ma, efficiency, v = fλ, Ohm’s law & series/parallel circuits',
        estimatedMinutes: 15,
        learningObjectives: [
          'Calculate speed, acceleration, force, work done, and efficiency.',
          'Apply v = fλ and distinguish transverse vs longitudinal waves.',
          'Solve series and parallel circuit problems using V = IR and P = IV.',
        ],
        keyTerms: [
          { term: 'Efficiency', definition: 'Useful energy (or power) output divided by total energy (or power) input × 100%.' },
          { term: 'Transverse Wave', definition: 'Wave where oscillations are perpendicular to the direction of energy transfer.' },
        ],
        notes: [
          {
            heading: 'Core Combined Science Equations',
            summary: 'Show formula, substitution, answer, and SI unit on every physics calculation to protect method marks.',
            formula: {
              label: 'Key Equations',
              expression: 'F = ma  |  W = Fd  |  v = fλ  |  V = IR',
              example: 'Wave of frequency 50 Hz and wavelength 0.4 m travels at v = 50 × 0.4 = 20 m/s.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_csc3_1', topicId: 'csc_3_1', category: 'Formula', front: 'How is current related in a series circuit?', back: 'Current is identical at every point around a single loop.' },
          { id: 'fc_csc3_2', topicId: 'csc_3_1', category: 'Formula', front: 'Give one example of a longitudinal wave.', back: 'Sound waves (compressions and rarefactions parallel to travel direction).' },
        ],
        questions: [
          {
            id: 'q_csc3_1', topicId: 'csc_3_1', unitId: 'csc_u3', difficulty: 'Core',
            question: 'A motor uses 250 J of electrical energy and outputs 150 J of useful kinetic energy. What is its efficiency?',
            options: ['40%', '60%', '75%', '167%'], correctIndex: 1,
            explanation: 'Efficiency = (150 / 250) × 100% = 60%.', marks: 2,
          },
          {
            id: 'q_csc3_2', topicId: 'csc_3_1', unitId: 'csc_u3', difficulty: 'Extended',
            question: 'A 12 V battery drives a 2 A current through a resistor. What is the resistance and power?',
            options: ['R = 6 Ω, P = 24 W', 'R = 24 Ω, P = 6 W', 'R = 6 Ω, P = 6 W', 'R = 0.17 Ω, P = 24 W'], correctIndex: 0,
            explanation: 'R = V/I = 12/2 = 6 Ω; P = IV = 2 × 12 = 24 W.', marks: 2,
          },
          {
            id: 'q_csc3_3', topicId: 'csc_3_1', unitId: 'csc_u3', difficulty: 'Core',
            question: 'Which thermal transfer method can travel across the vacuum of space?',
            options: ['Conduction', 'Convection', 'Infrared radiation', 'Evaporation'], correctIndex: 2,
            explanation: 'Infrared radiation is an electromagnetic wave and requires no medium.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const ACCOUNTING_UNITS: SyllabusUnit[] = [
  {
    id: 'acc_u1',
    number: 1,
    title: 'Double-Entry Bookkeeping & Books of Prime Entry',
    description: 'DEAD CLIC rule, cash books, sales/purchases journals, trial balance & errors.',
    topics: [
      {
        id: 'acc_1_1',
        unitId: 'acc_u1',
        code: 'AC1',
        title: 'Double Entry, Cash Books & Trial Balance',
        subtitle: 'Debit/credit rules, trade vs cash discounts & errors not revealed by a trial balance',
        estimatedMinutes: 15,
        learningObjectives: [
          'Apply double-entry rules accurately to assets, liabilities, capital, income, and expenses.',
          'Record bank and cash transactions including cash discounts in a 3-column cash book.',
          'Identify the six types of errors that do not affect Trial Balance agreement.',
        ],
        keyTerms: [
          { term: 'Accounting Equation', definition: 'Assets = Capital + Liabilities.' },
          { term: 'Error of Commission', definition: 'Posting the correct amount on the correct side, but to the wrong personal account of the same class.' },
        ],
        notes: [
          {
            heading: 'DEAD CLIC & Errors Not Shown by Trial Balance',
            summary: 'Use DEAD CLIC: Debit Expenses, Assets, Drawings; Credit Liabilities, Income, Capital. Remember trade discounts are deducted before entry and never appear in ledger accounts.',
            points: [
              'Omission: transaction completely missed from both books.',
              'Commission: wrong person’s account (e.g., A. Ali instead of B. Ali).',
              'Principle: wrong class of account (e.g., motor vehicle repair posted to Motor Vehicles asset).',
              'Original Entry, Reversal, and Compensating errors.',
            ],
            examinerTip: 'A Trial Balance checks mathematical equality of debits and credits—never write "it proves there are no errors".',
          },
        ],
        flashcards: [
          { id: 'fc_acc1_1', topicId: 'acc_1_1', category: 'Formula', front: 'What does DEAD CLIC stand for?', back: 'Debit: Expenses, Assets, Drawings | Credit: Liabilities, Income, Capital.' },
          { id: 'fc_acc1_2', topicId: 'acc_1_1', category: 'Definition', front: 'Are trade discounts recorded in the Discount Allowed / Received columns?', back: 'No—trade discounts reduce the invoice price immediately; only cash discounts go into the cash book.' },
        ],
        questions: [
          {
            id: 'q_acc1_1', topicId: 'acc_1_1', unitId: 'acc_u1', difficulty: 'Core',
            question: 'A business buys office equipment on credit from K. Patel. Which double entry is correct?',
            options: [
              'Debit Purchases, Credit K. Patel',
              'Debit Office Equipment, Credit K. Patel',
              'Debit K. Patel, Credit Office Equipment',
              'Debit Office Equipment, Credit Bank',
            ],
            correctIndex: 1,
            explanation: 'Office Equipment (non-current asset) increases (Debit) and K. Patel (trade payable liability) increases (Credit).', marks: 2,
          },
          {
            id: 'q_acc1_2', topicId: 'acc_1_1', unitId: 'acc_u1', difficulty: 'Extended',
            question: 'Posting wages paid to the Repairs account instead of Wages is an error of:',
            options: ['Principle', 'Commission', 'Complete reversal', 'Omission'], correctIndex: 1,
            explanation: 'Both Wages and Repairs are expenses (same class of account), making it an error of commission.', marks: 2,
          },
          {
            id: 'q_acc1_3', topicId: 'acc_1_1', unitId: 'acc_u1', difficulty: 'Core',
            question: 'Which item normally has a credit balance in a Trial Balance?',
            options: ['Drawings', 'Inventory', 'Trade payables', 'Carriage inwards'], correctIndex: 2,
            explanation: 'Trade payables are a current liability and carry a credit balance.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'acc_u2',
    number: 2,
    title: 'Verification & Accruals Adjustments',
    description: 'Bank reconciliation, control accounts, accruals, prepayments & depreciation.',
    topics: [
      {
        id: 'acc_2_1',
        unitId: 'acc_u2',
        code: 'AC2',
        title: 'Control Accounts, Bank Reconciliation & Depreciation',
        subtitle: 'Unpresented cheques, accruals concept, irrecoverable debts & reducing balance',
        estimatedMinutes: 16,
        learningObjectives: [
          'Update the Cash Book and prepare a Bank Reconciliation Statement.',
          'Adjust expenses for accruals and prepayments under the matching principle.',
          'Calculate straight-line and reducing-balance depreciation.',
        ],
        keyTerms: [
          { term: 'Accrual', definition: 'An expense incurred during the financial year that remains unpaid at year-end (current liability).' },
          { term: 'Prepayment', definition: 'An expense paid in advance for the next financial period (current asset).' },
        ],
        notes: [
          {
            heading: 'Depreciation & Bank Reconciliation Flow',
            summary: 'Update the Cash Book first for items shown on the bank statement (bank charges, dishonoured cheques, standing orders). Then reconcile using unpresented cheques and uncredited lodgements.',
            formula: {
              label: 'Straight-Line & Reducing Balance',
              expression: 'SL = (Cost − Residual) / Life   |   RB = Rate% × Net Book Value',
              example: '$10,000 van depreciated at 20% reducing balance: Year 1 = $2,000, Year 2 = 20% × $8,000 = $1,600.',
            },
          },
        ],
        flashcards: [
          { id: 'fc_acc2_1', topicId: 'acc_2_1', category: 'Definition', front: 'Which items go into the Bank Reconciliation Statement rather than updating the Cash Book?', back: 'Timing differences already in the Cash Book: unpresented cheques and uncredited deposits (plus bank errors).' },
          { id: 'fc_acc2_2', topicId: 'acc_2_1', category: 'Formula', front: 'How is an accrued expense treated in the Statement of Financial Position?', back: 'As a Current Liability.' },
        ],
        questions: [
          {
            id: 'q_acc2_1', topicId: 'acc_2_1', unitId: 'acc_u2', difficulty: 'Extended',
            question: 'Machinery cost $20,000 and is depreciated at 25% per annum using reducing balance. What is Year 2 depreciation?',
            options: ['$5,000', '$3,750', '$4,000', '$11,250'], correctIndex: 1,
            explanation: 'Year 1 dep = $5,000 -> NBV = $15,000. Year 2 dep = 25% of $15,000 = $3,750.', marks: 2,
          },
          {
            id: 'q_acc2_2', topicId: 'acc_2_1', unitId: 'acc_u2', difficulty: 'Core',
            question: 'Insurance paid in the year is $1,400, including $200 prepaid for next year. What expense goes to the Income Statement?',
            options: ['$1,600', '$1,400', '$1,200', '$200'], correctIndex: 2,
            explanation: 'Subtract closing prepayments: $1,400 − $200 = $1,200 matched to the current year.', marks: 2,
          },
          {
            id: 'q_acc2_3', topicId: 'acc_2_1', unitId: 'acc_u2', difficulty: 'Extended',
            question: 'A dishonoured cheque from a credit customer should be:',
            options: [
              'Credited to Cash Book Bank column and Debited to the customer',
              'Debited to Cash Book Bank column',
              'Ignored until next year',
              'Added to Sales Revenue',
            ],
            correctIndex: 0,
            explanation: 'The customer’s debt returns (Debit Customer / Sales Ledger Control) and Bank decreases (Credit Bank).', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'acc_u3',
    number: 3,
    title: 'Financial Statements & Ratio Analysis',
    description: 'Income statements, balance sheets, partnerships, manufacturing & accounting ratios.',
    topics: [
      {
        id: 'acc_3_1',
        unitId: 'acc_u3',
        code: 'AC3',
        title: 'Final Accounts & Accounting Ratios',
        subtitle: 'Cost of sales, inventory valuation (lower of cost & NRV), ROCE, current & acid-test ratios',
        estimatedMinutes: 16,
        learningObjectives: [
          'Calculate Cost of Sales, Gross Profit, and Profit for the Year.',
          'Value closing inventory at the lower of cost and net realisable value (IAS 2 / prudence).',
          'Compute and interpret Mark-up, Margin, ROCE, Current Ratio, and Liquid Ratio.',
        ],
        keyTerms: [
          { term: 'Net Realisable Value (NRV)', definition: 'Estimated selling price minus any further completion or selling costs.' },
          { term: 'Liquid (Acid-Test) Ratio', definition: '(Current Assets − Inventory) : Current Liabilities.' },
        ],
        notes: [
          {
            heading: 'Margin vs Mark-Up & Inventory Valuation',
            summary: 'Gross Profit Margin divides Gross Profit by Revenue, whereas Mark-up divides Gross Profit by Cost of Sales.',
            formula: {
              label: 'Cost of Sales & Ratios',
              expression: 'Cost of Sales = Opening Inv + Purchases + Carriage In − Purchase Returns − Closing Inv',
              example: 'Opening $3k + Purchases $18k − Closing $5k = Cost of Sales $16k.',
            },
            examinerTip: 'Carriage Inwards increases Cost of Sales; Carriage Outwards is an operating expense below Gross Profit.',
          },
        ],
        flashcards: [
          { id: 'fc_acc3_1', topicId: 'acc_3_1', category: 'Formula', front: 'How is closing inventory valued under the Prudence principle?', back: 'At the lower of Cost and Net Realisable Value (NRV).' },
          { id: 'fc_acc3_2', topicId: 'acc_3_1', category: 'Formula', front: 'Difference between Gross Profit Margin and Mark-Up?', back: 'Margin = GP / Sales Revenue; Mark-Up = GP / Cost of Sales.' },
        ],
        questions: [
          {
            id: 'q_acc3_1', topicId: 'acc_3_1', unitId: 'acc_u3', difficulty: 'Extended',
            question: 'Goods cost $800, but require $150 repair before selling for $880. At what value should inventory appear?',
            options: ['$880', '$800', '$730', '$650'], correctIndex: 2,
            explanation: 'NRV = $880 − $150 = $730. Lower of cost ($800) and NRV ($730) is $730.', marks: 2,
          },
          {
            id: 'q_acc3_2', topicId: 'acc_3_1', unitId: 'acc_u3', difficulty: 'Core',
            question: 'Current Assets = $42,000 (including $12,000 inventory) and Current Liabilities = $15,000. What is the Liquid Ratio?',
            options: ['2.8 : 1', '2.0 : 1', '0.8 : 1', '1.5 : 1'], correctIndex: 1,
            explanation: '(42,000 − 12,000) : 15,000 = 30,000 : 15,000 = 2.0 : 1.', marks: 2,
          },
          {
            id: 'q_acc3_3', topicId: 'acc_3_1', unitId: 'acc_u3', difficulty: 'Core',
            question: 'Where does Carriage Outwards appear in the Income Statement?',
            options: [
              'Added to Purchases in Trading section',
              'Deducted from Revenue',
              'Listed under Expenses after Gross Profit',
              'Included in Current Assets',
            ],
            correctIndex: 2,
            explanation: 'Carriage Outwards (delivery to customers) is a selling expense deducted after Gross Profit.', marks: 1,
          },
        ],
      },
    ],
  },
];
