import type { SyllabusUnit } from '../../types/study';

export const FRENCH_UNITS: SyllabusUnit[] = [
  {
    id: 'fre_u1',
    number: 1,
    title: 'Everyday Activities, Family & Present Tense',
    description: 'Present tense verbs, reflexive daily routines, negatives & personal opinions.',
    topics: [
      {
        id: 'fre_1_1',
        unitId: 'fre_u1',
        code: 'FR1.1',
        title: 'Present Tense, Negatives & Daily Routine',
        subtitle: 'Regular -er/-ir/-re verbs, être/avoir/aller/faire, reflexives & ne...jamais / ne...plus',
        estimatedMinutes: 15,
        learningObjectives: [
          'Conjugate regular and high-frequency irregular verbs accurately in the present tense.',
          'Form negative sandwiches (ne...pas, ne...jamais, ne...rien, ne...plus) and partitive de after negatives.',
          'Describe home life, chores, and daily reflexive routines cleanly.',
        ],
        keyTerms: [
          { term: 'Reflexive Verb', definition: 'Action done to oneself using pronouns me, te, se, nous, vous, se (e.g. je me réveille).' },
          { term: 'Negation Sandwich', definition: '"ne" sits before the conjugated verb (and object pronoun) and "pas/jamais/rien/plus" follows directly after.' },
        ],
        notes: [
          {
            heading: 'Four Essential Irregular Present Verbs',
            summary: 'Mastering avoir, être, aller, and faire unlocks present descriptions plus future and past compound tenses.',
            points: [
              'avoir: j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont',
              'être: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont',
              'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont',
              'After a negative ("Je n’ai pas..."), un/une/du/de la/des simplify to "de / d’".',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_fre1_1', topicId: 'fre_1_1', category: 'Formula', front: 'Translate "I never watch television" into French.', back: 'Je ne regarde jamais la télévision.' },
          { id: 'fc_fre1_2', topicId: 'fre_1_1', category: 'Definition', front: 'What does "ne ... plus" mean?', back: 'No longer / not anymore (e.g. Je ne mange plus de viande).' },
        ],
        questions: [
          {
            id: 'q_fre1_1', topicId: 'fre_1_1', unitId: 'fre_u1', difficulty: 'Core',
            question: 'Complete accurately: "Le matin, mon frère _____ à sept heures." (se réveiller)',
            options: ['se réveille', 'me réveille', 'se réveillent', 'te réveilles'], correctIndex: 0,
            explanation: '3rd person singular ("mon frère" = il) takes "se réveille".', marks: 1,
          },
          {
            id: 'q_fre1_2', topicId: 'fre_1_1', unitId: 'fre_u1', difficulty: 'Core',
            question: 'Which sentence correctly means "We have not got a dog"?',
            options: ['Nous n’avons pas de chien.', 'Nous avons ne pas un chien.', 'Nous ne sommes pas un chien.', 'Nous n’allons pas de chien.'], correctIndex: 0,
            explanation: 'After "ne ... pas", indefinite articles become "de/d’".', marks: 2,
          },
        ],
      },
      {
        id: 'fre_1_2',
        unitId: 'fre_u1',
        code: 'FR1.2',
        title: 'Leisure, Food, Health & Adjectives',
        subtitle: 'BANGS adjective placement, comparisons (plus...que), partitive articles & sport/music idioms',
        estimatedMinutes: 14,
        learningObjectives: [
          'Match masculine/feminine and plural adjective agreements accurately.',
          'Form comparatives ("plus sain que", "aussi intéressant que") and superlatives.',
        ],
        keyTerms: [
          { term: 'BANGS Adjectives', definition: 'Beauty, Age, Number, Goodness, Size adjectives usually precede the noun (e.g. une petite ville).' },
        ],
        notes: [
          {
            heading: 'Justifying Healthy Habits & Free Time',
            summary: 'Extend simple hobbies with frequency adverbs ("deux fois par semaine") and justification ("parce que cela me détend").',
            comparison: {
              headers: ['Structure', 'French Pattern', 'Example'],
              rows: [
                ['Comparative', 'plus / moins / aussi + adj + que', 'Le vélo est plus sain que la voiture.'],
                ['Irregular "better"', 'meilleur(e)(s) (NOT plus bon!)', 'L’eau est meilleure que le soda.'],
                ['Justification', 'car / parce que / ce qui est…', 'Je nage, ce qui est bon pour la santé.'],
              ],
            },
            examinerTip: 'Match adjectives to gender & plural: "des légumes verts", "une vie saine", "des sports fatigants".',
          },
        ],
        flashcards: [
          { id: 'fc_fre1_2b', topicId: 'fre_1_2', category: 'Formula', front: 'Compare "good" and "better": translate "Water is better than soda".', back: 'L’eau est meilleure que le soda (never "plus bonne"!).' },
        ],
        questions: [
          {
            id: 'q_fre1_3', topicId: 'fre_1_2', unitId: 'fre_u1', difficulty: 'Extended',
            question: 'Which connector introduces a balanced contrast ("however / nevertheless")?',
            options: ['Cependant', 'Parce que', 'De plus', 'D’abord'], correctIndex: 0,
            explanation: '"Cependant" or "pourtant" signals contrast cleanly.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'fre_u2',
    number: 2,
    title: 'Home, Town, School & Work Experience',
    description: 'Prepositions, modal verbs (pouvoir/devoir/vouloir), school subjects & future careers.',
    topics: [
      {
        id: 'fre_2_1_town',
        unitId: 'fre_u2',
        code: 'FR2.1',
        title: 'Home, Local Area & Environment',
        subtitle: 'Directions, "il y a / il n’y a pas de", prepositions & eco-actions (recycler, économiser)',
        estimatedMinutes: 14,
        learningObjectives: [
          'Describe town facilities, countryside vs city trade-offs, and local environmental issues.',
        ],
        keyTerms: [
          { term: 'Il faut + Infinitive', definition: '"One must / It is necessary to..." — top structure for town/environment solutions.' },
        ],
        notes: [
          {
            heading: 'Expressing Environmental Solutions',
            summary: 'Use "Pour protéger la planète, il faut utiliser les transports en commun et éviter le plastique."',
            points: [
              'Key eco-verbs (infinitives after il faut / on doit): recycler (recycle), économiser l’eau (save water), éteindre les lumières (turn off lights), éviter le gaspillage (avoid waste).',
              'Town balance: "Ce que j’aime dans ma ville, c’est… cependant, il y a trop de pollution et de circulation."',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_fre2_1t', topicId: 'fre_2_1_town', category: 'Application', front: 'Translate "There aren’t enough parks in my neighbourhood".', back: 'Il n’y a pas assez de parcs dans mon quartier.' },
        ],
        questions: [
          {
            id: 'q_fre2_1t', topicId: 'fre_2_1_town', unitId: 'fre_u2', difficulty: 'Core',
            question: 'Complete accurately: "À l’avenir, nous devons _____ plus de déchets." (recycle)',
            options: ['recycler', 'recyclons', 'recyclé', 'recyclait'], correctIndex: 0,
            explanation: 'After a conjugated modal verb ("devons"), the second verb stays in the infinitive.', marks: 1,
          },
        ],
      },
      {
        id: 'fre_2_2_sch',
        unitId: 'fre_u2',
        code: 'FR2.2',
        title: 'School Life, Rules & Career Plans',
        subtitle: 'Subjects, modal verbs (devoir/pouvoir/vouloir), uniform debates & part-time work',
        estimatedMinutes: 14,
        learningObjectives: [
          'Discuss school rules and timetable opinions using "on nous interdit de" / "il est interdit de".',
        ],
        keyTerms: [
          { term: 'Modal + Infinitive', definition: 'Je peux (I can), je dois (I must), je veux (I want) + direct infinitive with no preposition.' },
        ],
        notes: [
          {
            heading: 'Expressing Career Ambitions',
            summary: 'Pair present interest ("Je m’intéresse aux sciences") with future plans ("Plus tard, j’aimerais devenir médecin").',
            points: [
              'Rules & modals: on doit + inf (must), il est interdit de + inf (forbidden), on a le droit de + inf (allowed).',
              'Add an opinion on uniform: "L’uniforme évite les différences sociales, mais je le trouve inconfortable."',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_fre2_2s', topicId: 'fre_2_2_sch', category: 'Application', front: 'How do you say "I get on well with my teachers"?', back: 'Je m’entends bien avec mes professeurs.' },
        ],
        questions: [
          {
            id: 'q_fre2_2s', topicId: 'fre_2_2_sch', unitId: 'fre_u2', difficulty: 'Core',
            question: 'Which phrase means "Students must not use phones in class"?',
            options: ['Les élèves adorent utiliser...', 'Il est interdit d’utiliser son portable en classe.', 'Les élèves préfèrent...', 'Je voudrais un portable.'], correctIndex: 1,
            explanation: '"Il est interdit de + infinitive" cleanly expresses rules and prohibitions.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'fre_u3',
    number: 3,
    title: 'Past Tenses: Passé Composé & Imparfait',
    description: 'Completed past events, DR MRS VANDERTRAMP être verbs, agreement & imperfect descriptions.',
    topics: [
      {
        id: 'fre_2_1',
        unitId: 'fre_u3',
        code: 'FR3.1',
        title: 'Passé Composé vs Imparfait',
        subtitle: 'Avoir vs être auxiliaries, past participle agreement (-e/-s/-es) & scene setting',
        estimatedMinutes: 16,
        learningObjectives: [
          'Choose accurately between passé composé (completed event) and imparfait (habit/weather/description).',
          'Apply feminine/plural agreement on être and reflexive verbs.',
        ],
        keyTerms: [
          { term: 'Passé Composé', definition: 'Completed past event formed with present avoir/être + past participle.' },
          { term: 'Imparfait', definition: 'Repeated past habits, age, weather, or ongoing background ("was doing / used to").' },
        ],
        notes: [
          {
            heading: 'French Tenses Timeline: Combining Past, Present & Future',
            summary: 'Set the background scene in the Imparfait ("Il faisait beau, j’avais 12 ans") then drop the sudden completed action in the Passé Composé ("Tout à coup, mon ami est arrivé").',
            points: [
              'Imparfait stem: take the present "nous" form, drop "-ons", add -ais / -ais / -ait / -ions / -iez / -aient. (Only "être" is irregular: ét-!)',
              'Passé Composé: present avoir/être + past participle (-er→é, -ir→i, -re→u).',
              'DR & MRS VANDERTRAMP + reflexive verbs use ÊTRE and MUST agree with subject gender/plural (+e, +s, +es).',
              'Easy A* boost: always include ALL 3 timeframes in Paper 4 essays (past + present + futur proche/simple or conditional).',
            ],
            diagram: {
              src: '/assets/diagrams/fre_tense_timeline.svg',
              alt: 'Illustrated French tenses timeline showing Imparfait, Passé Composé, Présent, Futur Proche, and Simple/Conditional',
              caption: 'Visual French tenses timeline + DR & MRS VANDERTRAMP agreement reminder.',
            },
            examinerTip:
              'Double-check "je suis allé(e)" and "elles sont arrivées"—forgetting feminine/plural agreement with ÊTRE is the #1 mark lost in French essays.',
          },
        ],
        flashcards: [
          { id: 'fc_fre2_1', topicId: 'fre_2_1', category: 'Formula', front: 'Give the feminine plural passé composé of "elles (aller)".', back: 'Elles sont allées.' },
          { id: 'fc_fre2_2', topicId: 'fre_2_1', category: 'Formula', front: 'How is the imperfect stem formed?', back: 'Take present "nous" form, drop "-ons", and add -ais, -ais, -ait, -ions, -iez, -aient.' },
        ],
        questions: [
          {
            id: 'q_fre2_1', topicId: 'fre_2_1', unitId: 'fre_u3', difficulty: 'Extended',
            question: 'Choose the right form: "Hier soir, Marie _____ au cinéma avec ses amies."',
            options: ['a allé', 'est allée', 'est allé', 'allait'], correctIndex: 1,
            explanation: '"Aller" takes "être" and agrees with feminine singular Marie -> "est allée".', marks: 2,
          },
          {
            id: 'q_fre2_2', topicId: 'fre_2_1', unitId: 'fre_u3', difficulty: 'Core',
            question: 'Which describes past weather ("It was sunny")?',
            options: ['Il fait du soleil', 'Il faisait du soleil', 'Il fera du soleil', 'Il a fait demain'], correctIndex: 1,
            explanation: 'Background weather descriptions use the imperfect ("il faisait").', marks: 1,
          },
          {
            id: 'q_fre2_3', topicId: 'fre_2_1', unitId: 'fre_u3', difficulty: 'Extended',
            question: 'Which past participle matches "J’ai _____ mes devoirs" (finir)?',
            options: ['fini', 'finir', 'finis', 'finu'], correctIndex: 0,
            explanation: 'Regular -ir past participles end in -i ("fini").', marks: 1,
          },
        ],
      },
      {
        id: 'fre_3_2_hol',
        unitId: 'fre_u3',
        code: 'FR3.2',
        title: 'Travel, Holidays & Francophone Culture',
        subtitle: 'Transport, hotel problems, countries/prepositions (en/au/aux) & past holiday narratives',
        estimatedMinutes: 14,
        learningObjectives: [
          'Use en (feminine country), au (masculine), aux (plural), à (city) correctly.',
          'Narrate a past holiday including transport, weather, activities, and a minor mishap.',
        ],
        keyTerms: [
          { term: 'Venir de + Infinitive', definition: '"Just did something" — great recent-past idiom (e.g. Je viens de rentrer de Lyon).' },
        ],
        notes: [
          {
            heading: 'Country Prepositions Rule',
            summary: 'Countries ending in -e are mostly feminine ("en France", "en Espagne"); exceptions like "au Mexique" take "au"; plural like "aux États-Unis" take "aux".',
            comparison: {
              headers: ['Place Type', 'Preposition', 'Example'],
              rows: [
                ['Feminine country / continent', 'en', 'en France, en Italie, en Afrique'],
                ['Masculine country', 'au', 'au Maroc, au Canada, au Japon'],
                ['Plural country / City', 'aux / à', 'aux États-Unis · à Paris'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_fre3_2h', topicId: 'fre_3_2_hol', category: 'Formula', front: 'Translate "I went to Spain and Portugal".', back: 'Je suis allé(e) en Espagne et au Portugal.' },
        ],
        questions: [
          {
            id: 'q_fre3_2h', topicId: 'fre_3_2_hol', unitId: 'fre_u3', difficulty: 'Core',
            question: 'Choose the right preposition: "Nous allons passer nos vacances _____ Canada."',
            options: ['en', 'au', 'aux', 'à la'], correctIndex: 1,
            explanation: 'Masculine singular country (le Canada) takes "au".', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'fre_u4',
    number: 4,
    title: 'Future, Conditional & Higher Structures',
    description: 'Futur proche, futur simple, conditionnel, "si" clauses & subjonctif triggers.',
    topics: [
      {
        id: 'fre_3_1',
        unitId: 'fre_u4',
        code: 'FR4.1',
        title: 'Near/Simple Future & Conditionals',
        subtitle: 'Aller + inf, irregular stems (ser-, aur-, ir-, fer-) & "si + imparfait -> conditionnel"',
        estimatedMinutes: 15,
        learningObjectives: [
          'Contrast near future (aller + inf) with simple future endings (-ai, -as, -a, -ons, -ez, -ont).',
          'Write hypothetical "Si j’avais..." conditional sentences and set subjunctive wishes.',
        ],
        keyTerms: [
          { term: 'Conditionnel', definition: 'Future stem + imperfect endings ("would..."), ideal for aspirations and si-clauses.' },
        ],
        notes: [
          {
            heading: 'Three-Tense Rule for Top Writing Bands',
            summary: 'Include present, past, and future/conditional timeframes cleanly inside your 130–140 word Paper 4 essay.',
            comparison: {
              headers: ['Tense', 'How to Form', 'Key Irregular Stem'],
              rows: [
                ['Futur Proche', 'Present aller + infinitive', 'Je vais visiter / jouer'],
                ['Futur Simple', 'Infinitive + -ai/-as/-a/-ons/-ez/-ont', 'être→ser-, avoir→aur-, aller→ir-, faire→fer-'],
                ['Conditionnel', 'Future stem + -ais/-ais/-ait/-ions/-iez/-aient', 'Si j’avais…, je visiterais…'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_fre3_1', topicId: 'fre_3_1', category: 'Formula', front: 'Future/conditional stems of être, avoir, aller, and faire?', back: 'être -> ser-; avoir -> aur-; aller -> ir-; faire -> fer-.' },
          { id: 'fc_fre3_2', topicId: 'fre_3_1', category: 'Application', front: 'Translate "If I had more time, I would visit Paris".', back: 'Si j’avais plus de temps, je visiterais Paris.' },
        ],
        questions: [
          {
            id: 'q_fre3_1', topicId: 'fre_3_1', unitId: 'fre_u4', difficulty: 'Extended',
            question: 'Complete: "L’année prochaine, j’_____ étudier à Lyon." (aimer - conditional)',
            options: ['aimais', 'aimerais', 'ai aimé', 'aime'], correctIndex: 1,
            explanation: 'Conditional "aimerais" = "I would like to".', marks: 2,
          },
          {
            id: 'q_fre3_2', topicId: 'fre_3_1', unitId: 'fre_u4', difficulty: 'Core',
            question: 'Which sentence expresses near future ("We are going to play football")?',
            options: ['Nous jouons au foot.', 'Nous allons jouer au foot.', 'Nous avons joué au foot.', 'Nous jouions au foot.'], correctIndex: 1,
            explanation: 'Present aller + infinitive = futur proche.', marks: 1,
          },
          {
            id: 'q_fre3_3', topicId: 'fre_3_1', unitId: 'fre_u4', difficulty: 'Extended',
            question: 'In "Si j’étais riche, j’_____ une grande maison", which form fits?',
            options: ['achète', 'ai acheté', 'achèterais', 'achetais'], correctIndex: 2,
            explanation: 'Si + imperfect triggers the conditional ("achèterais").', marks: 2,
          },
        ],
      },
      {
        id: 'fre_4_2_pro',
        unitId: 'fre_u4',
        code: 'FR4.2',
        title: 'Pronouns, Subjunctive Triggers & Idioms',
        subtitle: 'Direct/indirect object pronouns (le/la/les, lui/leur), y/en & "bien que ce soit"',
        estimatedMinutes: 14,
        learningObjectives: [
          'Replace nouns cleanly with object pronouns (le, la, les, y, en) positioned BEFORE the verb.',
          'Deploy natural idiomatic expressions ("il vaut mieux", "bien que ce soit", "ce qui m’inquiète").',
        ],
        keyTerms: [
          { term: 'Pronoun "y" & "en"', definition: '"y" replaces "à + place/thing" ("there"); "en" replaces "de + noun/quantity" ("some/of it").' },
        ],
        notes: [
          {
            heading: 'Grade 8/9 Idiom Bank',
            summary: 'Drop one natural idiom per essay: "Ça vaut la peine" (It’s worth it) or "Pourvu qu’il fasse beau" (Hopefully the weather is nice).',
            points: [
              'Pronoun "y" replaces à + place ("Je vais à Lyon" → "J’y vais").',
              'Pronoun "en" replaces de/du/de la/des + noun ("J’achète des pommes" → "J’en achète").',
              'High-band set subjunctive: "Bien que ce soit cher…" (Although it may be expensive…).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_fre4_2p', topicId: 'fre_4_2_pro', category: 'Application', front: 'Replace the place: "Je vais à Paris demain" using a pronoun.', back: 'J’y vais demain ("y" replaces "à Paris").' },
        ],
        questions: [
          {
            id: 'q_fre4_2p', topicId: 'fre_4_2_pro', unitId: 'fre_u4', difficulty: 'Extended',
            question: 'Which pronoun replaces "de la musique" in "J’écoute beaucoup de musique -> J’_____ écoute beaucoup"?',
            options: ['y', 'en', 'le', 'lui'], correctIndex: 1,
            explanation: '"en" replaces nouns introduced by de / du / de la / des or quantities.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'fre_u5',
    number: 5,
    title: 'Listening, Reading & Writing Exam Craft',
    description: 'Distractor traps in Paper 1, reading synonyms in Paper 2 & Paper 4 checklist.',
    topics: [
      {
        id: 'fre_5_1',
        unitId: 'fre_u5',
        code: 'FR5.1',
        title: 'Listening & Reading Exam Strategies',
        subtitle: 'Negation traps ("ne...jamais/aucun"), time markers & synonym matching',
        estimatedMinutes: 13,
        learningObjectives: [
          'Spot negatives and speaker self-corrections in Paper 1 Listening.',
          'Match paraphrased French synonyms in Paper 2 Reading without copying whole unadapted chunks.',
        ],
        keyTerms: [
          { term: 'Synonym Trap', definition: 'Hearing/reading "gratuit" when the question writes "sans payer", or "hélas" when a speaker expresses regret.' },
        ],
        notes: [
          {
            heading: 'Answer in the Target Language Simply & Clearly',
            summary: 'For Reading open-ended questions, concise French lifted directly from the exact relevant clause wins marks cleanly without extra grammar errors. Watch for paraphrased synonyms and time-shift distractors in both Paper 1 and Paper 2.',
            points: [
              'Spot speaker self-corrections: "Je voulais aller à la piscine, mais finalement je suis allé au parc" → final answer is the park!',
              'Negatives flip meaning completely: listen/scan for "ne... jamais" (never), "ne... plus" (no longer), "ne... rien" (nothing), and "sans" (without).',
              'Classic synonym swaps: "gratuit" ↔ "sans payer", "cher" ↔ "coûteux", "ravi" ↔ "très content", "en avance" ↔ "avant l’heure".',
            ],
            examinerTip: 'Never copy a whole unrelated sentence in Reading comprehension—extra wrong information can invalidate an otherwise correct answer.',
          },
        ],
        flashcards: [
          { id: 'fc_fre5_1', topicId: 'fre_5_1', category: 'Application', front: 'If a speaker says "L’an dernier j’aimais le foot, mais maintenant je préfère nager", what do they like NOW?', back: 'Swimming (watch time markers like "l’an dernier" vs "maintenant").' },
        ],
        questions: [
          {
            id: 'q_fre5_1', topicId: 'fre_5_1', unitId: 'fre_u5', difficulty: 'Core',
            question: 'What does "gratuit" mean in French reading notices?',
            options: ['Expensive', 'Free of charge', 'Closed', 'Crowded'], correctIndex: 1,
            explanation: '"Gratuit" = free (entree gratuite = free entry).', marks: 1,
          },
        ],
      },
      {
        id: 'fre_5_2',
        unitId: 'fre_u5',
        code: 'FR5.2',
        title: 'Paper 4 Guided & Extended Writing Checklist',
        subtitle: 'Addressing all 4 bullets, formal vs informal emails & final grammar/gender check',
        estimatedMinutes: 13,
        learningObjectives: [
          'Cover all bullet tasks in 80–90 word and 130–140 word writing tasks.',
          'Run a 3-minute proofread checking verb endings, adjective gender (-e/-s), and accents.',
        ],
        keyTerms: [
          { term: 'Bullet Audit', definition: 'Ticking off every bullet task on the question paper—missing one bullet automatically caps Communication marks.' },
        ],
        notes: [
          {
            heading: 'Proofreading Checklist',
            summary: 'Verify: 1) Every bullet answered? 2) Present, past, and future used? 3) Plural -s/-ent endings? 4) é on regular -er past participles?',
            points: [
              'Check common swaps: "j’ai mangé" (I ate) vs "je mangeais" (I was eating) vs "je mangerai" (I will eat).',
              'Check gender on "être" past participles ("elle est allée", "nous sommes parti(e)s") and adjectives.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_fre5_2', topicId: 'fre_5_2', category: 'Application', front: 'Differentiate "j’ai mangé" from "je mangeais".', back: '"j’ai mangé" = I ate (completed); "je mangeais" = I was eating / used to eat.' },
        ],
        questions: [
          {
            id: 'q_fre5_2', topicId: 'fre_5_2', unitId: 'fre_u5', difficulty: 'Core',
            question: 'Why must you tick off every bullet point on Paper 4 Question 3?',
            options: [
              'Skipping a bullet point caps Communication marks even if your French is accurate',
              'Only the first two bullet points are graded for language range and accuracy',
              'Extra vocabulary outside the bullets earns bonus marks that replace missed points',
              'Missing a bullet point automatically deducts all marks earned on Question 1',
            ], correctIndex: 0,
            explanation: 'All bullet prompts are mandatory to reach the top Communication band.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const SPANISH_UNITS: SyllabusUnit[] = [
  {
    id: 'spa_u1',
    number: 1,
    title: 'Present Tense, Ser vs Estar & Gustar',
    description: 'Stem-changing boot verbs, DOCTOR vs PLACE, reflexives & agreement of gustar/encantar.',
    topics: [
      {
        id: 'spa_1_1',
        unitId: 'spa_u1',
        code: 'SP1.1',
        title: 'Ser vs Estar, Stem-Changers & Gustar',
        subtitle: 'DOCTOR vs PLACE rules, boot verbs (poder/querer/preferir) & me gusta / me gustan',
        estimatedMinutes: 15,
        learningObjectives: [
          'Choose accurately between ser (DOCTOR) and estar (PLACE).',
          'Conjugate stem-changing boot verbs (e→ie, o→ue, e→i) and match gustar to singular vs plural subjects.',
        ],
        keyTerms: [
          { term: 'DOCTOR (Ser)', definition: 'Description, Occupation, Characteristic, Time/Date, Origin, Relationship.' },
          { term: 'PLACE (Estar)', definition: 'Position, Location, Action (-ando/-iendo), Condition, Emotion.' },
        ],
        notes: [
          {
            heading: 'SER (DOCTOR) vs ESTAR (PLACE) & Gustar Agreement',
            summary: 'Geographic location ALWAYS uses ESTAR—even if a city never moves ("Madrid está en España"). For gustar/encantar, conjugate to match the THING liked (singular -a vs plural -an).',
            points: [
              'SER (soy, eres, es, somos, son): Date, Occupation, Characteristic, Time, Origin, Relationship.',
              'ESTAR (estoy, estás, está, estamos, están): Position, Location, Action (-ando/-iendo), Condition, Emotion.',
              'Gustar examples: "Me gusta jugar al fútbol" (infinitive → singular) vs "Me gustan las ciencias" (plural noun → gustan!).',
              'Boot verbs stem-change in yo/tú/él/ellos ONLY—never in nosotros/vosotros (e.g. puedo, puedes, podemos!).',
            ],
            diagram: {
              src: '/assets/diagrams/spa_ser_vs_estar.svg',
              alt: 'Illustrated twin cards comparing Spanish Ser (DOCTOR) vs Estar (PLACE) with examples',
              caption: 'DOCTOR vs PLACE cheat card: never confuse Ser and Estar again!',
            },
            examinerTip:
              'Watch the classic trap: "soy aburrido" = I am a boring person; "estoy aburrido" = I am bored right now! Accent marks on "estás / está / están" change meaning too.',
          },
        ],
        flashcards: [
          { id: 'fc_spa1_1', topicId: 'spa_1_1', category: 'Definition', front: 'Which verb expresses geographic location: ser or estar?', back: 'Always ESTAR (e.g. El estadio está en el norte).' },
          { id: 'fc_spa1_2', topicId: 'spa_1_1', category: 'Formula', front: 'When write "me encanta" vs "me encantan"?', back: '"me encanta" + singular noun or infinitive; "me encantan" + plural noun.' },
        ],
        questions: [
          {
            id: 'q_spa1_1', topicId: 'spa_1_1', unitId: 'spa_u1', difficulty: 'Core',
            question: 'Choose the right form: "Mi colegio _____ cerca de la estación."',
            options: ['es', 'está', 'son', 'están'], correctIndex: 1,
            explanation: 'Location always requires ESTAR ("está").', marks: 1,
          },
          {
            id: 'q_spa1_2', topicId: 'spa_1_1', unitId: 'spa_u1', difficulty: 'Core',
            question: 'Complete correctly: "A mí me _____ las películas de acción."',
            options: ['gusta', 'gustan', 'gusto', 'gustas'], correctIndex: 1,
            explanation: '"Las películas" is plural, so use "gustan".', marks: 1,
          },
          {
            id: 'q_spa1_3', topicId: 'spa_1_1', unitId: 'spa_u1', difficulty: 'Extended',
            question: 'Which is the "yo" present tense form of "preferir" (e → ie)?',
            options: ['prefero', 'prefiero', 'preferimos', 'prefirió'], correctIndex: 1,
            explanation: 'Boot stem change e→ie gives "prefiero".', marks: 2,
          },
        ],
      },
      {
        id: 'spa_1_2',
        unitId: 'spa_u1',
        code: 'SP1.2',
        title: 'Family, Free Time & Daily Routine',
        subtitle: 'Reflexive verbs (levantarse/acostarse), comparatives (más/menos...que) & opinions',
        estimatedMinutes: 14,
        learningObjectives: [
          'Describe daily routine with reflexive pronouns (me, te, se, nos, os, se) and time phrases.',
          'Use justified connectors ("porque", "ya que", "dado que", "sin embargo").',
        ],
        keyTerms: [
          { term: 'Reflexive Pronoun', definition: 'me/te/se/nos/os/se placed before conjugated verb ("Me ducho a las siete").' },
        ],
        notes: [
          {
            heading: 'Avoiding Repetitive "Porque es divertido"',
            summary: 'Rotate reasons: "me ayuda a relajarme", "me mantiene en forma", "es emocionante pero agotador".',
            points: [
              'Reflexive daily routine: me despierto (wake up), me levanto (get up), me ducho (shower), me acuesto (go to bed).',
              'Upgraded connectors: sin embargo (however), además (moreover), ya que / dado que (since), por lo tanto (therefore).',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_spa1_2b', topicId: 'spa_1_2', category: 'Application', front: 'Translate "I get along well with my sister".', back: 'Me llevo bien con mi hermana.' },
        ],
        questions: [
          {
            id: 'q_spa1_2b', topicId: 'spa_1_2', unitId: 'spa_u1', difficulty: 'Core',
            question: 'Which phrase means "Every day I wake up at 6:30"?',
            options: ['Todos los días me despierto a las seis y media.', 'Todos los días te despiertas...', 'Ayer me desperté...', 'Mañana me despertaré...'], correctIndex: 0,
            explanation: 'Present habitual routine in 1st person singular uses "me despierto".', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'spa_u2',
    number: 2,
    title: 'Home, Town, School & Global Issues',
    description: 'Neighbourhood descriptions, hay que / se debería, school rules & environment.',
    topics: [
      {
        id: 'spa_2_1_town',
        unitId: 'spa_u2',
        code: 'SP2.1',
        title: 'My Town, House & Environment',
        subtitle: 'Describing neighbourhoods, recycling/pollution & "hay que / se debe + infinitive"',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare town vs countryside advantages and propose solutions for traffic/pollution.',
        ],
        keyTerms: [
          { term: 'Se debería + Infinitive', definition: '"One ought to / We should..." — clean Grade 8/9 structure for environmental advice.' },
        ],
        notes: [
          {
            heading: 'Speaking & Writing Town Problems',
            summary: 'Mention "el transporte público", "la contaminación acústica", "zonas verdes", and "reciclar el vidrio y el plástico".',
            points: [
              'Top eco-structures: "Hay que + inf" (one must), "Se debería + inf" (we should), "Es imprescindible + inf" (it is essential to).',
              'City vs village contrast: "La ciudad ofrece muchas tiendas, pero prefiero el pueblo porque es más tranquilo."',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_spa2_1t', topicId: 'spa_2_1_town', category: 'Application', front: 'Translate "There is a lot of rubbish in the streets".', back: 'Hay mucha basura en las calles.' },
        ],
        questions: [
          {
            id: 'q_spa2_1t', topicId: 'spa_2_1_town', unitId: 'spa_u2', difficulty: 'Core',
            question: 'Which impersonal structure means "We must save water"?',
            options: ['Hay que ahorrar agua.', 'Tengo hambre de agua.', 'Agua hace frío.', 'Hace dos años agua.'], correctIndex: 0,
            explanation: '"Hay que + infinitive" cleanly expresses general obligation.', marks: 1,
          },
        ],
      },
      {
        id: 'spa_2_2_sch',
        unitId: 'spa_u2',
        code: 'SP2.2',
        title: 'School, Uniforms & Future Work',
        subtitle: 'Facilities, se prohíbe / está prohibido, part-time jobs & "en el futuro quisiera ser..."',
        estimatedMinutes: 14,
        learningObjectives: [
          'Express school rules and discuss advantages/drawbacks of school uniforms and work experience.',
        ],
        keyTerms: [
          { term: 'Está prohibido + Infinitive', definition: '"It is forbidden to..." — useful for debating school rules.' },
        ],
        notes: [
          {
            heading: 'Expressing Wishes Without Extra Conjugation',
            summary: '"Quisiera ser ingeniero" (I would like to be an engineer) or "Me gustaría trabajar en el extranjero". Pairing modal/wish starters with an infinitive gives instant top-band accuracy.',
            points: [
              'High-band school rules: "Hay que respetar..." (you must), "Se prohíbe usar el móvil..." (phones are banned), "Está prohibido correr..." (running is forbidden).',
              'Uniform debate: A favor — "fomenta la igualdad y ahorra tiempo"; En contra — "es caro y limita la personalidad".',
              'Future ambition starters: "En el futuro quisiera...", "Espero encontrar un trabajo que sea...", "Me gustaría ganar dinero para viajar."',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_spa2_2s', topicId: 'spa_2_2_sch', category: 'Application', front: 'Give one reason for and against school uniform in Spanish.', back: 'A favor: fomenta la igualdad. En contra: es caro y limita la individualidad.' },
        ],
        questions: [
          {
            id: 'q_spa2_2s', topicId: 'spa_2_2_sch', unitId: 'spa_u2', difficulty: 'Core',
            question: 'What does "asignaturas" mean in a school essay?',
            options: ['Homework', 'School subjects', 'Classrooms', 'Holidays'], correctIndex: 1,
            explanation: '"Las asignaturas" = school subjects (whereas "los deberes" = homework).', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'spa_u3',
    number: 3,
    title: 'Past Timeframes: Preterite & Imperfect',
    description: 'Completed preterite (-é/-ó/-í/-ió), irregular fui/tuve/hice & imperfect scene-setting.',
    topics: [
      {
        id: 'spa_2_1',
        unitId: 'spa_u3',
        code: 'SP3.1',
        title: 'Preterite vs Imperfect Narration',
        subtitle: 'Single completed events vs background/habits ("solía + inf") & vital preterite accents',
        estimatedMinutes: 16,
        learningObjectives: [
          'Conjugate regular -ar/-er/-ir preterites plus key irregulars (fui, tuve, hice, estuve, pude).',
          'Combine imperfect background ("hacía buen tiempo") with preterite action ("fuimos a la playa").',
        ],
        keyTerms: [
          { term: 'Preterite', definition: 'Completed past action with clear boundaries (ayer, el mes pasado, de repente).' },
          { term: 'Imperfect', definition: 'Ongoing past descriptions, age, weather, or habits ("era, tenía, solía jugar").' },
        ],
        notes: [
          {
            heading: 'Accents Change Meaning',
            summary: '"Hablo" (I speak) vs "habló" (he/she spoke) differ only by the accent mark on -ó!',
            comparison: {
              headers: ['Verb Group', 'Preterite Endings', 'Key Irregulars (yo)'],
              rows: [
                ['-AR (hablar)', '-é, -aste, -ó, -amos, -asteis, -aron', 'ir/ser→fui, hacer→hice'],
                ['-ER/-IR (comer/vivir)', '-í, -iste, -ió, -imos, -isteis, -ieron', 'tener→tuve, estar→estuve'],
                ['Imperfect scene', '-aba (AR) · -ía (ER/IR)', 'era (was), iba (went), veía (saw)'],
              ],
            },
            examinerTip: 'Never forget written accents on 1st & 3rd person singular preterites (comí, habló) — dropping them shifts the tense to present!',
          },
        ],
        flashcards: [
          { id: 'fc_spa2_1', topicId: 'spa_2_1', category: 'Formula', front: 'What are "I went" and "we went" in the preterite?', back: 'Fui (I went) and fuimos (we went) — irregular preterite of ir/ser.' },
          { id: 'fc_spa2_2', topicId: 'spa_2_1', category: 'Application', front: 'Translate "When I was young, I used to play tennis".', back: 'Cuando era joven, jugaba (o solía jugar) al tenis.' },
        ],
        questions: [
          {
            id: 'q_spa2_1', topicId: 'spa_2_1', unitId: 'spa_u3', difficulty: 'Core',
            question: 'Complete: "El verano pasado, mis padres y yo _____ a Valencia." (ir)',
            options: ['vamos', 'fuimos', 'íbamos', 'fueron'], correctIndex: 1,
            explanation: 'Completed past trip + "mis padres y yo" (nosotros) = "fuimos".', marks: 2,
          },
          {
            id: 'q_spa2_2', topicId: 'spa_2_1', unitId: 'spa_u3', difficulty: 'Core',
            question: 'Which means "Yesterday she studied for two hours"?',
            options: ['Ayer ella estudio dos horas.', 'Ayer ella estudió dos horas.', 'Ayer ella estudiaba mañana.', 'Ayer ella estudia.'], correctIndex: 1,
            explanation: '3rd person singular regular -ar preterite ends in "-ó".', marks: 1,
          },
          {
            id: 'q_spa2_3', topicId: 'spa_2_1', unitId: 'spa_u3', difficulty: 'Extended',
            question: 'Preterite "yo" form of "tener"?',
            options: ['tení', 'tuve', 'tengo', 'tenía'], correctIndex: 1,
            explanation: 'Irregular stem "tuv-" with unaccented endings: tuve.', marks: 2,
          },
        ],
      },
      {
        id: 'spa_3_2_hol',
        unitId: 'spa_u3',
        code: 'SP3.2',
        title: 'Holidays, Travel & Cultural Festivals',
        subtitle: 'Transport/hotel problems, food ordering, weather ("hizo sol") & "lo pasé bomba"',
        estimatedMinutes: 14,
        learningObjectives: [
          'Narrate a past holiday destination, accommodation quality, weather, and a surprise incident.',
        ],
        keyTerms: [
          { term: 'Acabar de + Infinitive', definition: '"Just finished doing..." — crisp natural idiom (e.g. Acabamos de volver de Madrid).' },
        ],
        notes: [
          {
            heading: 'Preterite Holiday Evaluatives & Narratives',
            summary: '"Fue inolvidable" (It was unforgettable), "Lo mejor fue..." (The best part was...), "Desafortunadamente perdimos las maletas" (Unfortunately we lost our suitcases). Mix preterite events with imperfect weather/hotel scene-setting.',
            comparison: {
              headers: ['Story Element', 'Spanish Phrase', 'Tense Used'],
              rows: [
                ['Scene & weather', 'Hacía calor y el hotel estaba limpio.', 'Imperfect (background)'],
                ['Completed trip', 'Fuimos en avión y visitamos museos.', 'Preterite (action)'],
                ['Final verdict', 'Lo pasé bomba; ¡fue inolvidable!', 'Preterite evaluation'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_spa3_2h', topicId: 'spa_3_2_hol', category: 'Application', front: 'How do you say "The hotel was dirty and noisy"?', back: 'El hotel estaba sucio y era ruidoso (ESTAR for condition, SER for permanent traits).' },
        ],
        questions: [
          {
            id: 'q_spa3_2h', topicId: 'spa_3_2_hol', unitId: 'spa_u3', difficulty: 'Core',
            question: 'Which phrase evaluates a holiday as "unforgettable"?',
            options: ['Fue inolvidable.', 'Fue terrible.', 'Fue aburrido.', 'Estaba lloviendo.'], correctIndex: 0,
            explanation: '"Inolvidable" = unforgettable.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'spa_u4',
    number: 4,
    title: 'Future, Conditional & Subjunctive Triggers',
    description: 'Ir a + inf, simple future, conditionals, set subjunctive phrases & por vs para.',
    topics: [
      {
        id: 'spa_3_1',
        unitId: 'spa_u4',
        code: 'SP4.1',
        title: 'Future, Conditional & Subjunctive Phrases',
        subtitle: 'Voy a + inf, irregular stems (tendr-, har-, podr-) & "ojalá / cuando sea mayor"',
        estimatedMinutes: 15,
        learningObjectives: [
          'Express plans via both "ir a + inf" and simple future (-é, -ás, -á, -emos, -án).',
          'Use conditionals ("me gustaría", "sería genial") and set subjunctives ("cuando sea mayor", "espero que sea").',
        ],
        keyTerms: [
          { term: 'Near Future', definition: 'Present "ir" (voy, vas, va, vamos, van) + a + infinitive.' },
          { term: 'Para + Infinitive', definition: '"In order to..." connecting actions cleanly to goals.' },
        ],
        notes: [
          {
            heading: 'Top-Band Connectors',
            summary: 'Contrast ideas with "por un lado ... por otro lado", "sin embargo", and "lo positivo es que...".',
            comparison: {
              headers: ['Timeframe', 'Structure', 'High-Band Example'],
              rows: [
                ['Near Future', 'voy/vas/va/vamos + a + inf', 'Voy a estudiar ingeniería.'],
                ['Simple Future', 'infinitive + -é/-ás/-á/-emos/-án', 'Tendré un buen trabajo.'],
                ['Conditional + Subj.', 'infinitive + -ía · cuando sea…', 'Cuando sea mayor, viviría en España.'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_spa3_1', topicId: 'spa_3_1', category: 'Formula', front: 'Simple future of tener (I will have) and hacer (I will do)?', back: 'Tendré and haré.' },
          { id: 'fc_spa3_2', topicId: 'spa_3_1', category: 'Application', front: 'What does "cuando sea mayor" mean?', back: 'When I am older (subjunctive "sea" triggered by "cuando" for a future event).' },
        ],
        questions: [
          {
            id: 'q_spa3_1', topicId: 'spa_3_1', unitId: 'spa_u4', difficulty: 'Core',
            question: 'Choose near-future: "Mañana _____ visitar el museo." (nosotros)',
            options: ['vamos a', 'fuimos a', 'iremos a', 'íbamos a'], correctIndex: 0,
            explanation: 'Nosotros near future = "vamos a".', marks: 1,
          },
          {
            id: 'q_spa3_2', topicId: 'spa_3_1', unitId: 'spa_u4', difficulty: 'Extended',
            question: 'Which sentence uses the conditional ("would be") accurately?',
            options: ['Sería genial viajar por Sudamérica.', 'Soy genial viajar...', 'Fui genial viajar...', 'Era genial viajar mañana.'], correctIndex: 0,
            explanation: '"Sería" = "it would be".', marks: 2,
          },
          {
            id: 'q_spa3_3', topicId: 'spa_3_1', unitId: 'spa_u4', difficulty: 'Extended',
            question: 'Complete simple future: "En el futuro, nosotros _____ menos energía." (consumir)',
            options: ['consumimos', 'consumiremos', 'consumíamos', 'consumieron'], correctIndex: 1,
            explanation: 'Simple future adds "-emos" onto the infinitive.', marks: 2,
          },
        ],
      },
      {
        id: 'spa_4_2_pro',
        unitId: 'spa_u4',
        code: 'SP4.2',
        title: 'Por vs Para & Direct Object Pronouns',
        subtitle: 'Reason/exchange/duration (por) vs goal/recipient/deadline (para) & lo/la/los/las',
        estimatedMinutes: 14,
        learningObjectives: [
          'Distinguish por (cause, exchange, length of time) from para (purpose, recipient, deadline).',
        ],
        keyTerms: [
          { term: 'Por vs Para', definition: 'Para = purpose/destination/deadline ("para aprobar"); Por = cause/price/duration ("por tres días").' },
        ],
        notes: [
          {
            heading: 'Quick Por vs Para Test',
            summary: 'If you can replace "for" with "in order to", use PARA ("Estudio mucho para sacar buenas notas").',
            comparison: {
              headers: ['Preposition', 'Use For…', 'Example'],
              rows: [
                ['PARA', 'Purpose, recipient, destination, deadline', 'Este regalo es para ti.'],
                ['POR', 'Cause/reason, duration, price/exchange, route', 'Estudié por dos horas.'],
                ['Direct Objects', 'lo / la / los / las BEFORE conjugated verb', 'Compro los libros → Los compro.'],
              ],
            },
          },
        ],
        flashcards: [
          { id: 'fc_spa4_2p', topicId: 'spa_4_2_pro', category: 'Formula', front: 'Choose por or para: "Compré un regalo _____ mi madre".', back: 'para ("para mi madre" = intended recipient).' },
        ],
        questions: [
          {
            id: 'q_spa4_2p', topicId: 'spa_4_2_pro', unitId: 'spa_u4', difficulty: 'Extended',
            question: 'Complete: "Repaso todos los días _____ aprobar mis exámenes."',
            options: ['por', 'para', 'con', 'sin'], correctIndex: 1,
            explanation: '"In order to pass" (purpose + infinitive) always uses "para".', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'spa_u5',
    number: 5,
    title: 'Listening, Reading & Writing Exam Craft',
    description: 'False friends ("éxito/soportar"), time-marker distractors & Paper 4 writing audit.',
    topics: [
      {
        id: 'spa_5_1',
        unitId: 'spa_u5',
        code: 'SP5.1',
        title: 'False Friends & Paper 1/2 Exam Traps',
        subtitle: 'Avoiding éxito/asistir/soportar false cognates, negatives (nunca/tampoco) & synonyms',
        estimatedMinutes: 13,
        learningObjectives: [
          'Avoid classic English-Spanish false friends ("éxito" = success, NOT exit; "asistir a" = attend, NOT help).',
          'Track time shifts and negatives ("ya no", "nunca", "nadie") in Listening and Reading.',
        ],
        keyTerms: [
          { term: 'False Friend (Falso Amigo)', definition: 'Spanish word resembling an English word with a completely different meaning (e.g. "embarazada" = pregnant, NOT embarrassed!).' },
        ],
        notes: [
          {
            heading: 'Top 4 IGCSE Spanish False Friends',
            summary: 'éxito = success (exit = salida); asistir = attend (help = ayudar); carpeta = folder (carpet = alfombra); soportar = put up with (support = apoyar).',
            points: [
              'More common Reading traps: "embarazada" = pregnant (embarrassed = avergonzado), "sensible" = sensitive (sensible = sensato), "asignatura" = school subject.',
              'Watch opinion flips: "Antes pensaba que… pero ahora creo que…" signals the FINAL current opinion.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_spa5_1', topicId: 'spa_5_1', category: 'Definition', front: 'What does "carpeta" mean in Spanish?', back: 'Folder (NOT carpet—carpet is alfombra).' },
        ],
        questions: [
          {
            id: 'q_spa5_1', topicId: 'spa_5_1', unitId: 'spa_u5', difficulty: 'Core',
            question: 'In Spanish, what does the false friend "tuvo mucho éxito" mean?',
            options: ['Found the emergency exit', 'Had great success', 'Left the room', 'Supported a friend'], correctIndex: 1,
            explanation: '"El éxito" means success (exit = la salida).', marks: 1,
          },
        ],
      },
      {
        id: 'spa_5_2',
        unitId: 'spa_u5',
        code: 'SP5.2',
        title: 'Paper 4 Essay Structuring & Proofread',
        subtitle: 'Addressing every bullet, three timeframes, accents & singular/plural gender checks',
        estimatedMinutes: 13,
        learningObjectives: [
          'Include three timeframes cleanly in extended essays and proofread gender/verb endings.',
        ],
        keyTerms: [
          { term: 'Three-Timeframe Balance', definition: 'Demonstrating control of present, preterite/imperfect, and future/conditional within 130–140 words.' },
        ],
        notes: [
          {
            heading: 'Quick 3-Minute Check Before Handing In Paper 4',
            summary: 'Check: "-a/-as" feminine agreements, "-os/-as" plurals, accents on preterite "habló / comí" and future "iré", and all bullets answered.',
            points: [
              '1) Bullet audit: tick off every prompt on the question paper so Communication marks are never capped.',
              '2) Three timeframes: confirm at least one clear Present, Past (preterite/imperfect), and Future/Conditional verb.',
              '3) Agreement & accents: scan noun endings ("las playas bonitas"), gustar ("me gustan"), and accents ("fui" has NO accent; "habló/comí/será" DO).',
            ],
            examinerTip: 'Never write "ser" for location ("está en Madrid") and check common false friends like "éxito" (success) and "asignatura" (school subject).',
          },
        ],
        flashcards: [
          { id: 'fc_spa5_2', topicId: 'spa_5_2', category: 'Application', front: 'Spot and fix the agreement error: "Las playas bonito en España".', back: '"Las playas bonitas en España" (feminine plural noun requires feminine plural "-as").' },
        ],
        questions: [
          {
            id: 'q_spa5_2', topicId: 'spa_5_2', unitId: 'spa_u5', difficulty: 'Core',
            question: 'Which proofreading fix makes "El comida fue delicioso" grammatically accurate?',
            options: ['La comida fue deliciosa', 'Los comida fue deliciosos', 'La comida fue delicioso', 'El comida fueron deliciosa'], correctIndex: 0,
            explanation: '"La comida" is feminine singular, so both article and adjective must agree (-a).', marks: 1,
          },
        ],
      },
    ],
  },
];
