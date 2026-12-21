import type { SyllabusUnit } from '../types/study';

export const GEOGRAPHY_UNITS: SyllabusUnit[] = [
  {
    id: 'geo_u1',
    number: 1,
    title: 'Population & Settlement',
    description: 'Demographic Transition Model, migration push/pull factors & urbanisation.',
    topics: [
      {
        id: 'geo_1_1',
        unitId: 'geo_u1',
        code: 'GE1',
        title: 'Population Pyramids, Migration & Urbanisation',
        subtitle: 'DTM stages, youth vs ageing dependency & squatter settlement upgrading',
        estimatedMinutes: 14,
        learningObjectives: [
          'Interpret population pyramids to identify LEDCs vs MEDCs and dependency ratios.',
          'Explain push and pull factors behind rural-urban and international migration.',
          'Evaluate strategies for managing rapid urban growth and informal housing.',
        ],
        keyTerms: [
          { term: 'Dependency Ratio', definition: 'Proportion of non-working population (ages 0–14 and 65+) supported by the economically active population (15–64).' },
          { term: 'Natural Increase', definition: 'Birth rate minus death rate (excluding migration).' },
        ],
        notes: [
          {
            heading: 'Demographic Transition & Settlement Patterns',
            summary: 'Wide-based triangular pyramids indicate high birth rates and lower life expectancy (DTM Stage 2), whereas narrow bases with wider tops signify ageing populations (Stage 4–5).',
            examinerTip: 'For 7-mark Geography case study questions, always name a real place/country and embed specific figures or named policies.',
          },
        ],
        flashcards: [
          { id: 'fc_geo1_1', topicId: 'geo_1_1', category: 'Definition', front: 'What does a wide base on a population pyramid show?', back: 'High birth rate / large youthful dependent population.' },
          { id: 'fc_geo1_2', topicId: 'geo_1_1', category: 'Application', front: 'Give two economic challenges of an ageing population (Stage 5).', back: 'Rising pension and healthcare costs alongside a shrinking tax-paying workforce.' },
        ],
        questions: [
          {
            id: 'q_geo1_1', topicId: 'geo_1_1', unitId: 'geo_u1', difficulty: 'Core',
            question: 'Which change marks the transition from Stage 1 to Stage 2 of the Demographic Transition Model?',
            options: [
              'Birth rate plunges sharply',
              'Death rate falls rapidly due to clean water and medicine while birth rate stays high',
              'Total population drops rapidly',
              'Net emigration doubles',
            ],
            correctIndex: 1,
            explanation: 'Stage 2 features falling mortality and persistently high birth rates, creating rapid population growth.', marks: 2,
          },
          {
            id: 'q_geo1_2', topicId: 'geo_1_1', unitId: 'geo_u1', difficulty: 'Core',
            question: 'Which is a PULL factor encouraging rural-urban migration?',
            options: [
              'Crop failure due to drought',
              'Higher-paid factory/service jobs and better hospitals in cities',
              'Lack of rural electricity',
              'Soil erosion',
            ],
            correctIndex: 1,
            explanation: 'Pull factors attract migrants toward perceived opportunities in the destination.', marks: 1,
          },
          {
            id: 'q_geo1_3', topicId: 'geo_1_1', unitId: 'geo_u1', difficulty: 'Extended',
            question: 'What is "self-help housing" improvement in informal settlements?',
            options: [
              'Bulldozing all settlements without replacement',
              'Providing residents with bricks, water pipes, and legal land titles to upgrade homes',
              'Moving residents to another country',
              'Raising property taxes by 300%',
            ],
            correctIndex: 1,
            explanation: 'Site-and-service / self-help schemes supply materials and infrastructure while keeping communities intact.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'geo_u2',
    number: 2,
    title: 'The Natural Environment',
    description: 'Plate tectonics, rivers, coastal landforms, weather & tropical ecosystems.',
    topics: [
      {
        id: 'geo_2_1',
        unitId: 'geo_u2',
        code: 'GE2',
        title: 'Rivers, Coasts, Volcanoes & Climate',
        subtitle: 'Erosion processes, meanders, constructive boundaries & Stevenson screens',
        estimatedMinutes: 15,
        learningObjectives: [
          'Explain hydraulic action, abrasion, attrition, and solution.',
          'Trace formation of meanders, ox-bow lakes, headlands, bays, and spits.',
          'Compare constructive, destructive, and conservative plate boundaries.',
        ],
        keyTerms: [
          { term: 'Longshore Drift', definition: 'Zig-zag transport of sediment along a coast driven by angled swash and perpendicular gravity backwash.' },
          { term: 'Subduction', definition: 'Denser oceanic plate sinking beneath a lighter continental plate at a destructive boundary.' },
        ],
        notes: [
          {
            heading: 'Four River & Coastal Erosion Processes',
            summary: 'Always distinguish erosion from transportation (traction, saltation, suspension, solution).',
            points: [
              'Hydraulic action: force of water/compressed air breaking rock cracks.',
              'Abrasion: sediment scraped against bed and banks like sandpaper.',
              'Attrition: pebbles colliding with each other to become smaller and rounder.',
              'Corrosion (Solution): slightly acidic water dissolving soluble rocks like limestone.',
            ],
          },
        ],
        flashcards: [
          { id: 'fc_geo2_1', topicId: 'geo_2_1', category: 'Definition', front: 'Why are Stevenson screens painted white and fitted with louvred sides?', back: 'White reflects solar radiation; louvres allow free air circulation while shading thermometers.' },
          { id: 'fc_geo2_2', topicId: 'geo_2_1', category: 'Application', front: 'How does an ox-bow lake form?', back: 'Lateral erosion narrows a meander neck until floodwater cuts straight through, and deposition seals off the bend.' },
        ],
        questions: [
          {
            id: 'q_geo2_1', topicId: 'geo_2_1', unitId: 'geo_u2', difficulty: 'Core',
            question: 'Which erosion process makes river pebbles smoother and smaller downstream?',
            options: ['Hydraulic action', 'Attrition', 'Traction', 'Saltation'], correctIndex: 1,
            explanation: 'Attrition is rock-on-rock collision reducing particle size and angularity.', marks: 1,
          },
          {
            id: 'q_geo2_2', topicId: 'geo_2_1', unitId: 'geo_u2', difficulty: 'Extended',
            question: 'On a river meander, where do maximum velocity and erosion occur?',
            options: [
              'Inside bend (slip-off slope)',
              'Outside bend (river cliff)',
              'Along the flood plain margin',
              'Only at the source',
            ],
            correctIndex: 1,
            explanation: 'Centrifugal flow directs the fastest thalweg onto the outer bank, creating an undercut river cliff.', marks: 2,
          },
          {
            id: 'q_geo2_3', topicId: 'geo_2_1', unitId: 'geo_u2', difficulty: 'Core',
            question: 'Which plate margin creates fold mountains and explosive composite volcanoes?',
            options: ['Constructive', 'Conservative', 'Destructive (convergent)', 'Passive margin'], correctIndex: 2,
            explanation: 'Subduction at destructive boundaries melts oceanic crust and compresses continental sediments.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'geo_u3',
    number: 3,
    title: 'Economic Development & Map Skills',
    description: 'Development indicators, energy, water, tourism & 4/6-figure grid references.',
    topics: [
      {
        id: 'geo_3_1',
        unitId: 'geo_u3',
        code: 'GE3',
        title: 'Development, Sustainability & OS Map Skills',
        subtitle: 'HDI vs GNI, ecotourism, water security & 6-figure grid coordinates',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare GNI per capita with Human Development Index (HDI).',
          'Read 4-figure and 6-figure grid references, contour intervals, and map scales.',
          'Evaluate sustainable management of energy, water, and tourism.',
        ],
        keyTerms: [
          { term: 'HDI', definition: 'Composite index combining life expectancy, mean/expected years of schooling, and GNI per capita (PPP).' },
          { term: 'Ecotourism', definition: 'Responsible travel to natural areas that conserves environments and benefits local communities.' },
        ],
        notes: [
          {
            heading: 'OS Map Reading Rule (Along the Corridor, Up the Stairs)',
            summary: 'Always read Eastings (bottom/top horizontal numbers) first, then Northings (left/right vertical numbers). Divide each grid square mentally into tenths for 6-figure precision.',
            examinerTip: 'When describing relief from contours, state exact spot heights, slope steepness (closely vs widely spaced contours), and compass directions.',
          },
        ],
        flashcards: [
          { id: 'fc_geo3_1', topicId: 'geo_3_1', category: 'Application', front: 'Which direction do closely packed contour lines indicate?', back: 'A steep gradient or cliff.' },
          { id: 'fc_geo3_2', topicId: 'geo_3_1', category: 'Definition', front: 'What are the three components of HDI?', back: 'Health (life expectancy), Education (years of schooling), and Income (GNI per capita).' },
        ],
        questions: [
          {
            id: 'q_geo3_1', topicId: 'geo_3_1', unitId: 'geo_u3', difficulty: 'Core',
            question: 'In a 6-figure grid reference 458 712, what does "458" represent?',
            options: ['Northing', 'Easting (read first)', 'Contour height in metres', 'Map scale'], correctIndex: 1,
            explanation: 'Eastings come first ("along the corridor"), followed by Northings ("up the stairs").', marks: 1,
          },
          {
            id: 'q_geo3_2', topicId: 'geo_3_1', unitId: 'geo_u3', difficulty: 'Core',
            question: 'Why is HDI a better measure of human wellbeing than GDP per capita alone?',
            options: [
              'HDI includes health and education outcomes alongside income',
              'GDP per capita excludes manufacturing',
              'HDI ignores income completely',
              'HDI measures volcanic activity',
            ],
            correctIndex: 0,
            explanation: 'Income can be unevenly distributed; HDI captures life expectancy and schooling access.', marks: 2,
          },
          {
            id: 'q_geo3_3', topicId: 'geo_3_1', unitId: 'geo_u3', difficulty: 'Extended',
            question: 'On a 1:50,000 map, a straight road measures 4 cm. What is its real ground distance?',
            options: ['0.5 km', '2.0 km', '4.0 km', '20 km'], correctIndex: 1,
            explanation: '1 cm = 50,000 cm = 500 m = 0.5 km. Therefore 4 cm = 2.0 km.', marks: 2,
          },
        ],
      },
    ],
  },
];

export const HISTORY_UNITS: SyllabusUnit[] = [
  {
    id: 'his_u1',
    number: 1,
    title: 'Peace Treaties & League of Nations (1919–1939)',
    description: 'Treaty of Versailles, Big Three aims, Manchuria & Abyssinia crises.',
    topics: [
      {
        id: 'his_1_1',
        unitId: 'his_u1',
        code: 'HI1',
        title: 'Versailles Settlement & League Failures',
        subtitle: 'Wilson, Clemenceau, Lloyd George, BRAT clauses & 1930s aggression',
        estimatedMinutes: 15,
        learningObjectives: [
          'Compare the competing aims of Clemenceau, Wilson, and Lloyd George at Paris.',
          'Recall main territorial, military, and reparation terms of Versailles.',
          'Explain why the League failed over Manchuria (1931) and Abyssinia (1935).',
        ],
        keyTerms: [
          { term: 'Article 231 (War Guilt)', definition: 'Clause forcing Germany to accept full legal responsibility for WWI, justifying reparations.' },
          { term: 'Collective Security', definition: 'Principle that League members unite diplomatically, economically, or militarily against any aggressor.' },
        ],
        notes: [
          {
            heading: 'BRAT Summary of the Treaty of Versailles',
            summary: 'Use BRAT to recall Germany’s main penalties: Blame (Article 231), Reparations (£6.6 billion), Armed Forces (100,000 troops, no air force/submarines, Rhineland demilitarised), Territory (Alsace-Lorraine, Polish Corridor, colonies).',
            examinerTip: 'For "How far do you agree?" 10-mark essays, argue BOTH sides clearly and reach a supported judgement in the conclusion.',
          },
        ],
        flashcards: [
          { id: 'fc_his1_1', topicId: 'his_1_1', category: 'Definition', front: 'Why did Clemenceau want harsher terms than Wilson?', back: 'France suffered huge destruction on its own soil and feared another German invasion.' },
          { id: 'fc_his1_2', topicId: 'his_1_1', category: 'Evaluation', front: 'Why did sanctions fail in the Abyssinia Crisis (1935)?', back: 'Britain and France excluded oil, coal, and steel and kept the Suez Canal open to avoid provoking Italy.' },
        ],
        questions: [
          {
            id: 'q_his1_1', topicId: 'his_1_1', unitId: 'his_u1', difficulty: 'Core',
            question: 'Which limit did the Treaty of Versailles impose on the German army?',
            options: ['100,000 men and no conscription', '500,000 men', 'Allowed 12 battleships and an air force', 'Permitted tanks in the Rhineland'], correctIndex: 0,
            explanation: 'Germany was restricted to 100,000 volunteer soldiers, no tanks, no submarines, and no air force.', marks: 2,
          },
          {
            id: 'q_his1_2', topicId: 'his_1_1', unitId: 'his_u1', difficulty: 'Extended',
            question: 'Why was the absence of the USA fatal to the League of Nations?',
            options: [
              'Without the world’s largest economy, trade sanctions lacked teeth and major powers continued trading with aggressors',
              'The USA controlled Europe’s borders',
              'Geneva was located in New York',
              'The League had no Assembly',
            ],
            correctIndex: 0,
            explanation: 'US economic clout was essential to enforce effective trade sanctions.', marks: 2,
          },
          {
            id: 'q_his1_3', topicId: 'his_1_1', unitId: 'his_u1', difficulty: 'Core',
            question: 'What was the name of the League commission sent to investigate Japan’s invasion of Manchuria?',
            options: ['Dawes Plan', 'Lytton Commission', 'Hoare-Laval Pact', 'Locarno Treaties'], correctIndex: 1,
            explanation: 'The Lytton Report took nearly a year to publish, condemning Japan—who simply left the League.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'his_u2',
    number: 2,
    title: 'Origins & Crises of the Cold War',
    description: 'Yalta & Potsdam, Iron Curtain, Berlin Blockade, Cuba & Vietnam.',
    topics: [
      {
        id: 'his_2_1',
        unitId: 'his_u2',
        code: 'HI2',
        title: 'Containment, Berlin & Cuban Missile Crisis',
        subtitle: 'Truman Doctrine, Marshall Plan, 1948 Airlift & 1962 Brinkmanship',
        estimatedMinutes: 16,
        learningObjectives: [
          'Trace how Yalta (Feb 1945) cooperation broke down by Potsdam (July 1945).',
          'Explain Truman Doctrine, Marshall Plan, Cominform, and Berlin Airlift.',
          'Assess outcomes of the 1962 Cuban Missile Crisis for JFK, Khrushchev, and détente.',
        ],
        keyTerms: [
          { term: 'Truman Doctrine (1947)', definition: 'US policy committing financial and military aid to help countries resist communist takeover (Containment).' },
          { term: 'Quarantine (Naval Blockade)', definition: 'Kennedy’s 1962 blockade around Cuba stopping Soviet ships delivering missiles.' },
        ],
        notes: [
          {
            heading: 'Why Trust Collapsed Between 1945 and 1948',
            summary: 'At Potsdam, Truman replaced Roosevelt, the US tested the atomic bomb secretly before telling Stalin, and the Red Army refused free elections across Eastern Europe.',
            examinerTip: 'Notice how the Marshall Plan ($13B economic aid) worked hand-in-hand with the Truman Doctrine to halt poverty-driven communism.',
          },
        ],
        flashcards: [
          { id: 'fc_his2_1', topicId: 'his_2_1', category: 'Application', front: 'How did the Western Allies defeat Stalin’s 1948–49 Berlin Blockade without firing a shot?', back: 'Through the 11-month Berlin Airlift supplying 2.3 million residents by cargo plane.' },
          { id: 'fc_his2_2', topicId: 'his_2_1', category: 'Evaluation', front: 'What secret deal ended the Cuban Missile Crisis?', back: 'Soviets removed missiles from Cuba; US pledged not to invade Cuba and secretly removed Jupiter missiles from Turkey.' },
        ],
        questions: [
          {
            id: 'q_his2_1', topicId: 'his_2_1', unitId: 'his_u2', difficulty: 'Core',
            question: 'What was Stalin’s 1947 political response coordinating European communist parties against the Marshall Plan?',
            options: ['NATO', 'Cominform', 'SEATO', 'Locarno'], correctIndex: 1,
            explanation: 'Cominform aligned Eastern European communist parties under Moscow; Comecon followed for economic integration.', marks: 2,
          },
          {
            id: 'q_his2_2', topicId: 'his_2_1', unitId: 'his_u2', difficulty: 'Extended',
            question: 'Which direct communication link was installed after the 1962 Cuban Missile Crisis?',
            options: [
              'Washington–Moscow Hotline',
              'Berlin Wall checkpoint',
              'SALT II radar treaty',
              'European Coal Community',
            ],
            correctIndex: 0,
            explanation: 'Both superpowers set up a direct teletype hotline and signed the 1963 Limited Test Ban Treaty.', marks: 2,
          },
          {
            id: 'q_his2_3', topicId: 'his_2_1', unitId: 'his_u2', difficulty: 'Core',
            question: 'Why was West Berlin vulnerable during the Cold War?',
            options: [
              'It lay 160 km inside the Soviet occupation zone of Germany',
              'It had no airport',
              'It belonged to France alone',
              'It bordered the Mediterranean Sea',
            ],
            correctIndex: 0,
            explanation: 'West Berlin was an island surrounded completely by Soviet-controlled East Germany.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'his_u3',
    number: 3,
    title: 'Source Evaluation & Historical Skills',
    description: 'Origin, purpose, reliability, utility & cross-referencing sources in Paper 2.',
    topics: [
      {
        id: 'his_3_1',
        unitId: 'his_u3',
        code: 'HI3',
        title: 'Evaluating Provenance, Utility & Reliability',
        subtitle: 'Analysing cartoons, speeches & cross-referencing sources',
        estimatedMinutes: 13,
        learningObjectives: [
          'Move beyond "Source A is biased so it is useless" to balanced utility judgements.',
          'Cross-reference source claims against contextual historical knowledge.',
          'Decode political cartoons using symbolism, captions, and target audience.',
        ],
        keyTerms: [
          { term: 'Provenance', definition: 'Who created the source, when, where, and for what audience or purpose.' },
          { term: 'Utility', definition: 'How valuable a source is to a historian studying a specific question—even biased sources reveal attitudes.' },
        ],
        notes: [
          {
            heading: 'Paper 2 Source Method',
            summary: 'Never dismiss a source solely because it is biased. Propaganda is highly useful for showing what a government wanted citizens to believe.',
            examinerTip: 'Always quote details from the source AND test them against your own contextual knowledge ("This is supported/contradicted by...").',
          },
        ],
        flashcards: [
          { id: 'fc_his3_1', topicId: 'his_3_1', category: 'Evaluation', front: 'Why can a biased wartime poster still be useful to a historian?', back: 'It reveals official government messaging, fears, and what values were used to persuade the public.' },
          { id: 'fc_his3_2', topicId: 'his_3_1', category: 'Application', front: 'What three checks test a source’s reliability?', back: 'Content accuracy (contextual knowledge), Cross-referencing with other sources, and Provenance (purpose/audience).' },
        ],
        questions: [
          {
            id: 'q_his3_1', topicId: 'his_3_1', unitId: 'his_u3', difficulty: 'Extended',
            question: 'What is the strongest way to evaluate whether two sources agree in a Paper 2 comparison?',
            options: [
              'Summarise Source A then Source B separately without comparing',
              'Compare specific points of agreement AND disagreement with supporting quotes from both',
              'Pick whichever source is longer',
              'Ignore the captions and dates',
            ],
            correctIndex: 1,
            explanation: 'Direct point-by-point comparison of both similarities and differences reaches the top level band.', marks: 2,
          },
          {
            id: 'q_his3_2', topicId: 'his_3_1', unitId: 'his_u3', difficulty: 'Core',
            question: 'When analysing a 1938 newspaper cartoon, why check the publication country and exact month?',
            options: [
              'To establish the cartoonist’s perspective and the specific crisis being commented on',
              'Only to count how many words appear',
              'Because dates replace analysis',
              'To prove newspapers never lie',
            ],
            correctIndex: 0,
            explanation: 'Exact timing and country reveal political sympathies (e.g., pro-appeasement vs anti-Nazi criticism).', marks: 2,
          },
          {
            id: 'q_his3_3', topicId: 'his_3_1', unitId: 'his_u3', difficulty: 'Core',
            question: 'Which statement about source utility is accurate?',
            options: [
              'Private diaries are always 100% objective',
              'Every source has limitations and strengths depending on the enquiry focus',
              'Official speeches contain no bias',
              'Cartoons cannot be used as evidence',
            ],
            correctIndex: 1,
            explanation: 'Historians weigh what a source reveals honestly against what its author may exaggerate or omit.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const GLOBAL_PERSPECTIVES_UNITS: SyllabusUnit[] = [
  {
    id: 'gp_u1',
    number: 1,
    title: 'Evaluating Evidence & Reasoning',
    description: 'Fact vs opinion, value judgements, vested interest, sample bias & reliability.',
    topics: [
      {
        id: 'gp_1_1',
        unitId: 'gp_u1',
        code: 'GP1',
        title: 'Bias, Vested Interest & Strength of Evidence',
        subtitle: 'Testing author expertise, sample size, currency & tone',
        estimatedMinutes: 13,
        learningObjectives: [
          'Distinguish facts, opinions, predictions, and value judgements.',
          'Evaluate sources for expertise, vested interest, corroboration, and emotional bias.',
          'Assess statistical claims for sample size, representativeness, and correlation vs causation.',
        ],
        keyTerms: [
          { term: 'Vested Interest', definition: 'When an author stands to gain financially, politically, or socially from convincing the audience.' },
          { term: 'Value Judgement', definition: 'A statement assessing whether something is right, fair, moral, or desirable rather than purely factual.' },
        ],
        notes: [
          {
            heading: 'RAVEN Source Evaluation Framework',
            summary: 'Check Reputation (expertise), Ability to know (primary access), Vested interest (financial/political motive), Evidence cited (data vs anecdote), and Neutrality (tone).',
            examinerTip: 'Never write "it is reliable because it is on the internet" or "it is unreliable because it is old"—state specifically WHY that weakens or strengthens the claim.',
          },
        ],
        flashcards: [
          { id: 'fc_gp1_1', topicId: 'gp_1_1', category: 'Definition', front: 'Give an example of vested interest in a source.', back: 'A soda company funding a study claiming sugary drinks do not affect health.' },
          { id: 'fc_gp1_2', topicId: 'gp_1_1', category: 'Definition', front: 'Why does correlation not prove causation?', back: 'Two trends may rise together due to coincidence or a third hidden variable.' },
        ],
        questions: [
          {
            id: 'q_gp1_1', topicId: 'gp_1_1', unitId: 'gp_u1', difficulty: 'Core',
            question: 'Which statement is a value judgement rather than a verifiable fact?',
            options: [
              'Global solar capacity grew in 2024',
              'Governments have a moral duty to fund clean energy immediately',
              'The survey interviewed 1,200 households',
              'Water boils at 100 °C at 1 atm',
            ],
            correctIndex: 1,
            explanation: '"Moral duty" expresses a normative ethical judgement rather than an objective measurement.', marks: 2,
          },
          {
            id: 'q_gp1_2', topicId: 'gp_1_1', unitId: 'gp_u1', difficulty: 'Extended',
            question: 'A skincare brand surveys 25 of its own employees and claims "96% satisfaction nationwide". What is the key flaw?',
            options: [
              'Small, unrepresentative, and biased sample with vested interest',
              'Use of percentages',
              'Too many respondents',
              'Published too recently',
            ],
            correctIndex: 0,
            explanation: '25 employees cannot represent a nation and face strong employment pressure to praise the firm.', marks: 2,
          },
          {
            id: 'q_gp1_3', topicId: 'gp_1_1', unitId: 'gp_u1', difficulty: 'Core',
            question: 'What strengthens the credibility of a newspaper report on water pollution?',
            options: [
              'Citing independent peer-reviewed laboratory test data',
              'Using exclamation marks and loaded adjectives',
              'Hiding all author names',
              'Relying on a single anonymous comment',
            ],
            correctIndex: 0,
            explanation: 'Named, independent empirical testing provides verifiable corroboration.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'gp_u2',
    number: 2,
    title: 'Research Methodology & Causes/Consequences',
    description: 'Primary vs secondary research, questionnaires, interviews & systemic causes.',
    topics: [
      {
        id: 'gp_2_1',
        unitId: 'gp_u2',
        code: 'GP2',
        title: 'Testing Claims & Designing Research',
        subtitle: 'Choosing methods, avoiding leading questions & separating causes from effects',
        estimatedMinutes: 13,
        learningObjectives: [
          'Propose specific research methods (questionnaires, structured interviews, official census) to test a claim.',
          'Spot leading questions and unclear scales in survey design.',
          'Trace local, national, and global causes and consequences of global issues.',
        ],
        keyTerms: [
          { term: 'Leading Question', definition: 'A survey question phrased to push respondents toward a desired answer.' },
          { term: 'Triangulation', definition: 'Using multiple independent research methods or sources to verify findings.' },
        ],
        notes: [
          {
            heading: 'Designing Research to Test a Claim',
            summary: 'In Paper 1 "How could you test this claim?" questions, specify WHO you would ask, HOW (method + sample size), WHAT data you collect, and WHY that tests the hypothesis.',
          },
        ],
        flashcards: [
          { id: 'fc_gp2_1', topicId: 'gp_2_1', category: 'Application', front: 'Why is "Don’t you agree plastic bags are terrible?" a poor survey question?', back: 'It is a leading question using emotive language that biases responses.' },
          { id: 'fc_gp2_2', topicId: 'gp_2_1', category: 'Application', front: 'What makes a "How to test a claim" answer score full marks?', back: 'Naming method, target sample, specific questions/variables, and comparison control.' },
        ],
        questions: [
          {
            id: 'q_gp2_1', topicId: 'gp_2_1', unitId: 'gp_u2', difficulty: 'Core',
            question: 'Which research design best tests whether free public buses reduce city car traffic?',
            options: [
              'Interview one taxi driver once',
              'Compare traffic counter data and commuter surveys before and 6 months after free bus introduction',
              'Read an old tourism brochure',
              'Ask five students in a single classroom',
            ],
            correctIndex: 1,
            explanation: 'Before/after traffic counts combined with commuter surveys provide objective behavioural evidence.', marks: 2,
          },
          {
            id: 'q_gp2_2', topicId: 'gp_2_1', unitId: 'gp_u2', difficulty: 'Core',
            question: 'What is a key strength of closed multiple-choice questionnaire items?',
            options: [
              'Easy to quantify and compare statistically across large samples',
              'They reveal deep personal life stories automatically',
              'They require no sampling plan',
              'They eliminate translation issues everywhere',
            ],
            correctIndex: 0,
            explanation: 'Closed questions produce structured quantitative data ideal for charts and comparisons.', marks: 1,
          },
          {
            id: 'q_gp2_3', topicId: 'gp_2_1', unitId: 'gp_u2', difficulty: 'Extended',
            question: 'When comparing a local cause vs a global cause of food price inflation, what is a global cause?',
            options: [
              'A storm blocking one village bridge',
              'International shipping disruptions and global fertiliser shortages',
              'One bakery closing early on Friday',
              'A school canteen price change',
            ],
            correctIndex: 1,
            explanation: 'Global causes operate across borders via international supply chains and commodity markets.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'gp_u3',
    number: 3,
    title: 'Perspectives & Reasoned Solutions',
    description: 'Comparing stakeholder viewpoints, empathy, trade-offs & Paper 1 extended justification.',
    topics: [
      {
        id: 'gp_3_1',
        unitId: 'gp_u3',
        code: 'GP3',
        title: 'Comparing Perspectives & Justifying Courses of Action',
        subtitle: 'Economic, environmental, cultural & ethical lenses in structured arguments',
        estimatedMinutes: 14,
        learningObjectives: [
          'Contrast local, national, and global stakeholder perspectives fairly.',
          'Evaluate proposed policies by weighing feasibility, cost, equity, and unintended side effects.',
          'Write balanced, evidence-backed conclusions in Paper 1 extended responses.',
        ],
        keyTerms: [
          { term: 'Perspective', definition: 'A worldview shaped by values, culture, economic role, and personal experience.' },
          { term: 'Feasibility', definition: 'How practical, affordable, and politically achievable a proposed solution is.' },
        ],
        notes: [
          {
            heading: 'Evaluating Competing Solutions (Paper 1 Final Question)',
            summary: 'Rank one action clearly above alternatives by weighing cost, timeframe, stakeholder buy-in, and potential drawbacks of each option.',
            examinerTip: 'Never sit on the fence in the final question—explicitly state which solution is strongest and explain why alternatives fall short.',
          },
        ],
        flashcards: [
          { id: 'fc_gp3_1', topicId: 'gp_3_1', category: 'Evaluation', front: 'What criteria make an argument stronger than an alternative in Paper 1?', back: 'Concrete empirical evidence, balanced consideration of counter-arguments, and realistic feasibility.' },
          { id: 'fc_gp3_2', topicId: 'gp_3_1', category: 'Application', front: 'Why consider both economic and environmental impacts before recommending a policy?', back: 'Effective solutions must remain financially sustainable while avoiding ecological harm.' },
        ],
        questions: [
          {
            id: 'q_gp3_1', topicId: 'gp_3_1', unitId: 'gp_u3', difficulty: 'Extended',
            question: 'In a Paper 1 24-mark evaluation comparing three actions, what separates the top mark band?',
            options: [
              'Repeating Source 1 word for word',
              'Weighing pros, cons, feasibility, and evidence across options before justifying one clear recommendation',
              'Listing ten bullet points with no explanation',
              'Writing only about the option you personally dislike',
            ],
            correctIndex: 1,
            explanation: 'Balanced comparison using source evidence plus a reasoned judgement unlocks top-band marks.', marks: 2,
          },
          {
            id: 'q_gp3_2', topicId: 'gp_3_1', unitId: 'gp_u3', difficulty: 'Core',
            question: 'Why might a rural farmer and an urban consumer view a carbon fuel tax differently?',
            options: [
              'Farmers rely heavily on diesel machinery and long transport, whereas urban commuters may have public transit options',
              'Farmers never use transport',
              'Taxes only apply on weekends',
              'Urban consumers grow all their own wheat',
            ],
            correctIndex: 0,
            explanation: 'Different economic dependencies and available alternatives shape stakeholder perspectives.', marks: 2,
          },
          {
            id: 'q_gp3_3', topicId: 'gp_3_1', unitId: 'gp_u3', difficulty: 'Core',
            question: 'Which factor weakens a proposed global treaty?',
            options: [
              'Lack of independent enforcement mechanisms or funding for low-income nations',
              'Clear measurable targets',
              'Scientific monitoring',
              'Community consultation',
            ],
            correctIndex: 0,
            explanation: 'Without enforcement or financial support, compliance often lags.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const ENVIRONMENTAL_MGMT_UNITS: SyllabusUnit[] = [
  {
    id: 'em_u1',
    number: 1,
    title: 'Rocks, Energy & Agriculture',
    description: 'Rock cycle, mining restoration, fossil vs renewables & sustainable farming.',
    topics: [
      {
        id: 'em_1_1',
        unitId: 'em_u1',
        code: 'EM1',
        title: 'Mining, Energy Resources & Soil Management',
        subtitle: 'Open-cast vs shaft mining, fracking, biofuels, salinisation & crop rotation',
        estimatedMinutes: 14,
        learningObjectives: [
          'Compare surface mining impacts with restoration strategies (bioremediation, landfill/lakes).',
          'Evaluate fossil fuels, nuclear, solar, wind, hydro, and geothermal energy.',
          'Explain causes and control of soil erosion, waterlogging, and salinisation.',
        ],
        keyTerms: [
          { term: 'Salinisation', definition: 'Build-up of toxic mineral salts in topsoil caused by over-irrigation and rapid evaporation.' },
          { term: 'Contour Ploughing', definition: 'Ploughing across slope contours rather than up and down to trap rainwater and curb soil erosion.' },
        ],
        notes: [
          {
            heading: 'Sustainable Agriculture & Energy Mix',
            summary: 'No single renewable solves everything: solar and wind are intermittent and require grid storage, whereas geothermal/HEP are geographically restricted.',
            examinerTip: 'When explaining eutrophication, follow the exact chain: excess fertiliser runoff -> algal bloom -> blocked sunlight -> plant death -> bacterial decomposition uses O₂ -> fish suffocate.',
          },
        ],
        flashcards: [
          { id: 'fc_em1_1', topicId: 'em_1_1', category: 'Definition', front: 'How does terracing prevent soil erosion on steep hillsides?', back: 'Flat steps slow surface runoff velocity, allowing water to infiltrate instead of washing soil downhill.' },
          { id: 'fc_em1_2', topicId: 'em_1_1', category: 'Application', front: 'Give two ways a disused open-cast mine can be restored.', back: 'Refill and cap with topsoil for forestry/agriculture, or flood to create wildlife/recreation lakes.' },
        ],
        questions: [
          {
            id: 'q_em1_1', topicId: 'em_1_1', unitId: 'em_u1', difficulty: 'Core',
            question: 'Which sequence correctly explains eutrophication in lakes?',
            options: [
              'Fertiliser leaching -> algal bloom -> light blocked -> decomposers consume oxygen -> aquatic animals die',
              'Algal bloom -> acid rain -> ozone hole -> soil erosion',
              'Pesticide spraying -> instant freezing -> fish growth',
              'Wind erosion -> oil spill -> desalination',
            ],
            correctIndex: 0,
            explanation: 'Bacterial decay of dead algae and submerged plants depletes dissolved oxygen (anoxia).', marks: 2,
          },
          {
            id: 'q_em1_2', topicId: 'em_1_1', unitId: 'em_u1', difficulty: 'Extended',
            question: 'Why does drip (trickle) irrigation reduce soil salinisation compared with flood irrigation?',
            options: [
              'It delivers small precise water volumes directly to roots, limiting surface evaporation',
              'It adds extra sea salt to water',
              'It washes topsoil downhill',
              'It works only in snow',
            ],
            correctIndex: 0,
            explanation: 'Less standing surface water means less capillary rise and evaporation leaving salts behind.', marks: 2,
          },
          {
            id: 'q_em1_3', topicId: 'em_1_1', unitId: 'em_u1', difficulty: 'Core',
            question: 'Which renewable source provides reliable baseload power in volcanic regions?',
            options: ['Wind power', 'Solar PV', 'Geothermal energy', 'Tidal barrage'], correctIndex: 2,
            explanation: 'Underground heat flows continuously 24/7 regardless of weather.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'em_u2',
    number: 2,
    title: 'Water, Oceans & Atmosphere',
    description: 'Water security, El Niño, overfishing, acid rain, ozone depletion & climate.',
    topics: [
      {
        id: 'em_2_1',
        unitId: 'em_u2',
        code: 'EM2',
        title: 'Freshwater, Marine Fisheries & Atmospheric Pollution',
        subtitle: 'Aquifers, cholera prevention, quotas, greenhouse gases vs ozone hole',
        estimatedMinutes: 15,
        learningObjectives: [
          'Evaluate dams, desalination, and aquifer extraction for water-scarce regions.',
          'Distinguish stratospheric ozone depletion (CFCs / UV-B) from enhanced greenhouse warming (CO₂ / CH₄).',
          'Explain sustainable fishery controls (quotas, mesh sizes, closed seasons, marine reserves).',
        ],
        keyTerms: [
          { term: 'El Niño', definition: 'Periodic reversal/weakening of Pacific trade winds warming eastern Pacific waters and suppressing nutrient upwelling off Peru.' },
          { term: 'Aquifer', definition: 'Permeable underground rock layer holding extractable groundwater.' },
        ],
        notes: [
          {
            heading: 'Do Not Confuse Ozone Depletion with Global Warming',
            summary: 'Ozone depletion (caused by CFCs breaking down O₃, allowing harmful UV radiation through) is a separate mechanism from climate change (greenhouse gases trapping outgoing infrared heat).',
          },
        ],
        flashcards: [
          { id: 'fc_em2_1', topicId: 'em_2_1', category: 'Definition', front: 'Why do minimum net mesh-size laws protect future fish stocks?', back: 'They allow immature juvenile fish to escape and reach breeding age before capture.' },
          { id: 'fc_em2_2', topicId: 'em_2_1', category: 'Definition', front: 'Main pollutants causing acid rain?', back: 'Sulfur dioxide (SO₂) and nitrogen oxides (NOₓ) reacting with atmospheric water vapour.' },
        ],
        questions: [
          {
            id: 'q_em2_1', topicId: 'em_2_1', unitId: 'em_u2', difficulty: 'Core',
            question: 'Which gases are the primary drivers of stratospheric ozone depletion?',
            options: ['Chlorofluorocarbons (CFCs)', 'Oxygen and argon', 'Water vapour alone', 'Helium'], correctIndex: 0,
            explanation: 'UV light splits chlorine atoms from CFCs, catalysing breakdown of O₃ molecules.', marks: 1,
          },
          {
            id: 'q_em2_2', topicId: 'em_2_1', unitId: 'em_u2', difficulty: 'Extended',
            question: 'During an El Niño event off the coast of Peru, why do anchovy catches collapse?',
            options: [
              'Warm surface water caps cold nutrient-rich upwelling, starving plankton food chains',
              'The ocean freezes solid',
              'Salinity drops to zero',
              'Hurricanes destroy nets in Antarctica',
            ],
            correctIndex: 0,
            explanation: 'Suppressed upwelling cuts nitrates/phosphates, causing phytoplankton and fish stocks to fall.', marks: 2,
          },
          {
            id: 'q_em2_3', topicId: 'em_2_1', unitId: 'em_u2', difficulty: 'Core',
            question: 'How does flue-gas desulfurisation in power stations reduce acid rain?',
            options: [
              'Reacting exhaust SO₂ with limestone/calcium carbonate before chimney release',
              'Cooling water in oceans',
              'Adding lead to coal',
              'Increasing chimney height only',
            ],
            correctIndex: 0,
            explanation: 'Scrubbing exhaust gases removes acidic sulfur dioxide rather than merely dispersing it.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'em_u3',
    number: 3,
    title: 'Ecosystems, Biodiversity & Human Population',
    description: 'Food webs, ecological sampling, deforestation, conservation & population.',
    topics: [
      {
        id: 'em_3_1',
        unitId: 'em_u3',
        code: 'EM3',
        title: 'Sampling, Carbon Cycle & Biodiversity Conservation',
        subtitle: 'Quadrats, transects, pitfall traps, CITES, debt-for-nature swaps & national parks',
        estimatedMinutes: 14,
        learningObjectives: [
          'Use random quadrats and belt transects accurately in fieldwork.',
          'Explain deforestation impacts on carbon sinks, hydrological cycles, and biodiversity.',
          'Evaluate biosphere reserves, seed banks, zoos, and CITES.',
        ],
        keyTerms: [
          { term: 'Belt Transect', definition: 'Sampling along a straight line at regular intervals to investigate how species change across an environmental gradient.' },
          { term: 'Biosphere Reserve', definition: 'Protected area combining a strict core conservation zone with buffer and sustainable-use outer zones.' },
        ],
        notes: [
          {
            heading: 'Fieldwork Sampling Choice',
            summary: 'Use random coordinates with quadrats to estimate species density in uniform habitats; use a transect line when measuring change from shade to sun or shore to inland.',
          },
        ],
        flashcards: [
          { id: 'fc_em3_1', topicId: 'em_3_1', category: 'Application', front: 'When should you use a systematic transect rather than random quadrats?', back: 'When testing how species distribution changes across an environmental gradient (e.g., seashore to dunes).' },
          { id: 'fc_em3_2', topicId: 'em_3_1', category: 'Definition', front: 'What is CITES?', back: 'International treaty banning or regulating cross-border trade in endangered wildlife species and products.' },
        ],
        questions: [
          {
            id: 'q_em3_1', topicId: 'em_3_1', unitId: 'em_u3', difficulty: 'Core',
            question: 'Which fieldwork tool is designed to sample ground-dwelling beetles and insects overnight?',
            options: ['Pitfall trap', 'Anemometer', 'Secchi disc', 'Rain gauge'], correctIndex: 0,
            explanation: 'A pitfall trap sunk flush with the soil collects crawling surface invertebrates safely.', marks: 1,
          },
          {
            id: 'q_em3_2', topicId: 'em_3_1', unitId: 'em_u3', difficulty: 'Extended',
            question: 'Why does large-scale tropical deforestation reduce regional rainfall?',
            options: [
              'Fewer trees lower transpiration, reducing local atmospheric humidity and cloud formation',
              'Tree roots create ocean tides',
              'Soil turns into basalt rock',
              'Atmospheric nitrogen triples',
            ],
            correctIndex: 0,
            explanation: 'Rainforest canopies recycle massive volumes of moisture via transpiration.', marks: 2,
          },
          {
            id: 'q_em3_3', topicId: 'em_3_1', unitId: 'em_u3', difficulty: 'Core',
            question: 'How do you eliminate human bias when placing 10 quadrats in a meadow?',
            options: [
              'Throw quadrats randomly by eye',
              'Place all quadrats near the path',
              'Use a random number generator to pick grid coordinates',
              'Sample only where flowers look tallest',
            ],
            correctIndex: 2,
            explanation: 'Random coordinate generation ensures unbiased representative sampling.', marks: 1,
          },
        ],
      },
    ],
  },
];

export const FRENCH_UNITS: SyllabusUnit[] = [
  {
    id: 'fre_u1',
    number: 1,
    title: 'Everyday Life, School & Free Time',
    description: 'Present tense verbs, reflexive routines, negatives & opinion phrases.',
    topics: [
      {
        id: 'fre_1_1',
        unitId: 'fre_u1',
        code: 'FR1',
        title: 'Present Tense, Negatives & Daily Opinions',
        subtitle: 'Regular -er/-ir/-re verbs, être/avoir/aller/faire & ne...jamais / ne...plus',
        estimatedMinutes: 14,
        learningObjectives: [
          'Conjugate key regular and irregular verbs accurately in the present tense.',
          'Form negative sentences cleanly using ne...pas, ne...jamais, ne...rien, and ne...plus.',
          'Express justified opinions ("parce que", "selon moi", "ce qui me plaît").',
        ],
        keyTerms: [
          { term: 'Reflexive Verb', definition: 'Action done to oneself using reflexive pronouns me, te, se, nous, vous, se (e.g., je me lève).' },
          { term: 'Negation Sandwich', definition: '"ne" goes before the conjugated verb (and pronoun) and "pas/jamais/rien" goes immediately after.' },
        ],
        notes: [
          {
            heading: 'High-Frequency Irregular Verbs & Negatives',
            summary: 'Mastering avoir, être, aller, and faire unlocks almost every tense in IGCSE French, because they also serve as auxiliaries and future triggers.',
            points: [
              'je vais / tu vas / il va / nous allons / vous allez / ils vont (aller)',
              'j’ai / tu as / il a / nous avons / vous avez / ils ont (avoir)',
              'ne ... jamais (never), ne ... plus (no longer), ne ... rien (nothing)',
            ],
            examinerTip: 'Never forget the two-part negative in writing: dropping "ne" in informal speech is fine in conversation, but written IGCSE exams require full "ne ... pas".',
          },
        ],
        flashcards: [
          { id: 'fc_fre1_1', topicId: 'fre_1_1', category: 'Formula', front: 'Translate "I never watch television" into French.', back: 'Je ne regarde jamais la télévision.' },
          { id: 'fc_fre1_2', topicId: 'fre_1_1', category: 'Definition', front: 'What does "ne ... plus" mean?', back: 'No longer / not anymore (e.g., Je n’habite plus ici).' },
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
            options: [
              'Nous n’avons pas de chien.',
              'Nous avons ne pas un chien.',
              'Nous ne sommes pas un chien.',
              'Nous n’allons pas de chien.',
            ],
            correctIndex: 0,
            explanation: 'After "ne ... pas", indefinite articles (un/une/des) become "de/d’".', marks: 2,
          },
          {
            id: 'q_fre1_3', topicId: 'fre_1_1', unitId: 'fre_u1', difficulty: 'Extended',
            question: 'Which connector means "however / nevertheless" to introduce a balanced contrast?',
            options: ['Cependant', 'Parce que', 'De plus', 'D’abord'], correctIndex: 0,
            explanation: '"Cependant" (or "pourtant / néanmoins") signals contrast cleanly in essays.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'fre_u2',
    number: 2,
    title: 'Past Tenses: Passé Composé & Imparfait',
    description: 'DR MRS VANDERTRAMP verbs, past participle agreement & habitual descriptions.',
    topics: [
      {
        id: 'fre_2_1',
        unitId: 'fre_u2',
        code: 'FR2',
        title: 'Passé Composé vs Imparfait',
        subtitle: 'Avoir vs être auxiliaries, completed actions vs background descriptions',
        estimatedMinutes: 15,
        learningObjectives: [
          'Distinguish completed past events (passé composé) from ongoing background/habits (imparfait).',
          'Apply être agreement (-e, -s, -es) on movement and reflexive verbs.',
          'Combine both tenses smoothly in narrative essays.',
        ],
        keyTerms: [
          { term: 'Passé Composé', definition: 'Completed action in the past formed with present avoir/être + past participle.' },
          { term: 'Imparfait', definition: 'Ongoing states, weather, age, or habitual past actions ("used to / was doing").' },
        ],
        notes: [
          {
            heading: 'When to Use Passé Composé vs Imparfait',
            summary: 'Set the scene with the imparfait ("Il faisait beau, j’avais dix ans") and narrate sudden events with the passé composé ("Tout à coup, mon ami est arrivé").',
            examinerTip: 'All reflexive verbs take "être" in the passé composé: "Elle s’est levée" (not "a levé").',
          },
        ],
        flashcards: [
          { id: 'fc_fre2_1', topicId: 'fre_2_1', category: 'Formula', front: 'Give the feminine plural passé composé of "elles (aller)".', back: 'Elles sont allées.' },
          { id: 'fc_fre2_2', topicId: 'fre_2_1', category: 'Formula', front: 'How is the imperfect stem formed for regular verbs?', back: 'Take the present "nous" form, drop "-ons", and add -ais, -ais, -ait, -ions, -iez, -aient.' },
        ],
        questions: [
          {
            id: 'q_fre2_1', topicId: 'fre_2_1', unitId: 'fre_u2', difficulty: 'Extended',
            question: 'Choose the correct form: "Hier soir, Marie _____ au cinéma avec ses amies."',
            options: ['a allé', 'est allée', 'est allé', 'allait'], correctIndex: 1,
            explanation: '"Aller" takes "être" and agrees with feminine singular Marie -> "est allée".', marks: 2,
          },
          {
            id: 'q_fre2_2', topicId: 'fre_2_1', unitId: 'fre_u2', difficulty: 'Core',
            question: 'Which verb correctly describes past weather: "It was sunny"?',
            options: ['Il fait du soleil', 'Il faisait du soleil', 'Il fera du soleil', 'Il a fait du soleil demain'], correctIndex: 1,
            explanation: 'Background weather descriptions use the imperfect ("il faisait").', marks: 1,
          },
          {
            id: 'q_fre2_3', topicId: 'fre_2_1', unitId: 'fre_u2', difficulty: 'Extended',
            question: 'Which past participle matches "j’ai ____ mes devoirs" (finir)?',
            options: ['fini', 'finir', 'finis', 'finu'], correctIndex: 0,
            explanation: 'Regular -ir verbs form their past participle with -i ("fini"), without agreement after avoir unless a preceding direct object exists.', marks: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'fre_u3',
    number: 3,
    title: 'Future, Conditional & Writing Excellence',
    description: 'Futur proche, futur simple, conditional idioms & Paper 4 checklist.',
    topics: [
      {
        id: 'fre_3_1',
        unitId: 'fre_u3',
        code: 'FR3',
        title: 'Future Plans, Conditionals & Essay Structures',
        subtitle: 'Aller + infinitive, irregular future stems (ser-, aur-, ir-) & "si + imparfait"',
        estimatedMinutes: 14,
        learningObjectives: [
          'Use both near future (aller + infinitive) and simple future stems.',
          'Add conditional wishes ("je voudrais", "ce serait génial") for Grade 8/9 complexity.',
          'Cover all bullet points evenly in Paper 4 130–140 word essays.',
        ],
        keyTerms: [
          { term: 'Futur Proche', definition: 'Present tense of "aller" + infinitive meaning "going to do something".' },
          { term: 'Conditionnel', definition: 'Future stem + imperfect endings ("would..."), ideal for wishes and hypothetical si-clauses.' },
        ],
        notes: [
          {
            heading: 'Three-Tense Rule for Top Writing Marks',
            summary: 'Examiners reward writing that uses present, past, and future/conditional timeframes accurately while answering every bullet point.',
            examinerTip: 'Include one "si + imperfect -> conditional" sentence, e.g., "Si j’avais plus d’argent, je voyagerais autour du monde."',
          },
        ],
        flashcards: [
          { id: 'fc_fre3_1', topicId: 'fre_3_1', category: 'Formula', front: 'What is the simple future / conditional stem of "être" and "avoir"?', back: 'être -> ser- (je serai / serais); avoir -> aur- (j’aurai / aurais).' },
          { id: 'fc_fre3_2', topicId: 'fre_3_1', category: 'Application', front: 'Translate "If I had the time, I would visit Paris".', back: 'Si j’avais le temps, je visiterais Paris.' },
        ],
        questions: [
          {
            id: 'q_fre3_1', topicId: 'fre_3_1', unitId: 'fre_u3', difficulty: 'Extended',
            question: 'Complete the conditional sentence: "L’année prochaine, j’_____ étudier à Lyon." (aimer)',
            options: ['aimais', 'aimerais', 'ai aimé', 'aime'], correctIndex: 1,
            explanation: 'Conditional "aimerais" = "I would like to".', marks: 2,
          },
          {
            id: 'q_fre3_2', topicId: 'fre_3_1', unitId: 'fre_u3', difficulty: 'Core',
            question: 'Which sentence expresses the near future ("We are going to play football")?',
            options: [
              'Nous jouons au foot.',
              'Nous allons jouer au foot.',
              'Nous avons joué au foot.',
              'Nous jouions au foot.',
            ],
            correctIndex: 1,
            explanation: 'Present of aller ("allons") + infinitive ("jouer") forms the futur proche.', marks: 1,
          },
          {
            id: 'q_fre3_3', topicId: 'fre_3_1', unitId: 'fre_u3', difficulty: 'Extended',
            question: 'In "Si j’étais riche, j’____ une grande maison", which verb form completes the rule correctly?',
            options: ['achète', 'ai acheté', 'achèterais', 'achetais'], correctIndex: 2,
            explanation: 'Si + imperfect triggers the conditional ("achèterais").', marks: 2,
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
    description: 'Stem-changing verbs, DOCTOR vs PLACE & expressing likes cleanly.',
    topics: [
      {
        id: 'spa_1_1',
        unitId: 'spa_u1',
        code: 'SP1',
        title: 'Ser vs Estar, Stem-Changers & Gustar',
        subtitle: 'Permanent traits vs states/locations, boot verbs & me gusta / me gustan',
        estimatedMinutes: 14,
        learningObjectives: [
          'Choose accurately between ser (DOCTOR) and estar (PLACE).',
          'Conjugate key stem-changing verbs (poder, querer, preferir, jugar).',
          'Agree "gustar", "encantar", and "interesar" with singular vs plural nouns.',
        ],
        keyTerms: [
          { term: 'DOCTOR (Ser)', definition: 'Description, Occupation, Characteristic, Time/Date, Origin, Relationship.' },
          { term: 'PLACE (Estar)', definition: 'Position, Location, Action (-ando/-iendo), Condition, Emotion.' },
        ],
        notes: [
          {
            heading: 'Mastering Ser vs Estar & Gustar',
            summary: 'Remember location ALWAYS uses estar even for permanent buildings ("Madrid está en España"). For gustar, match -a with singular nouns/infinitives and -an with plural nouns.',
            examinerTip: '"Me gusta los deportes" is a classic error—use "Me gustan los deportes" because "los deportes" is plural.',
          },
        ],
        flashcards: [
          { id: 'fc_spa1_1', topicId: 'spa_1_1', category: 'Definition', front: 'Which verb is used for geographic location in Spanish—ser or estar?', back: 'Always ESTAR (e.g., El museo está en el centro).' },
          { id: 'fc_spa1_2', topicId: 'spa_1_1', category: 'Formula', front: 'When do you write "me encanta" vs "me encantan"?', back: '"Me encanta" + singular noun or verb; "me encantan" + plural noun.' },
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
            explanation: '"Las películas" is plural, so the verb must be plural ("gustan").', marks: 1,
          },
          {
            id: 'q_spa1_3', topicId: 'spa_1_1', unitId: 'spa_u1', difficulty: 'Extended',
            question: 'Which is the "yo" present tense form of "preferir" (e -> ie)?',
            options: ['prefero', 'prefiero', 'preferimos', 'prefirió'], correctIndex: 1,
            explanation: 'Inside the "boot" (yo, tú, él, ellos), e changes to ie: "prefiero".', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'spa_u2',
    number: 2,
    title: 'Past Timeframes: Preterite & Imperfect',
    description: 'Completed past events, irregular preterites (fui/tuve/hice) & imperfect habits.',
    topics: [
      {
        id: 'spa_2_1',
        unitId: 'spa_u2',
        code: 'SP2',
        title: 'Preterite vs Imperfect Narration',
        subtitle: 'Single completed actions vs ongoing past descriptions & "solía + infinitive"',
        estimatedMinutes: 15,
        learningObjectives: [
          'Conjugate regular -ar/-er/-ir preterite verbs including accent marks on 1st and 3rd singular.',
          'Recall irregular preterites: fui (ir/ser), tuve, hice, estuve, pude.',
          'Contrast preterite actions with imperfect scene-setting.',
        ],
        keyTerms: [
          { term: 'Preterite', definition: 'Completed past action at a specific moment (ayer, el año pasado, de repente).' },
          { term: 'Imperfect', definition: 'Repeated habits, descriptions, age, or ongoing background ("era, tenía, jugaba").' },
        ],
        notes: [
          {
            heading: 'Accents Matter in Preterite',
            summary: '"Hablo" (I speak) vs "habló" (he/she spoke) differ solely by the accent mark—always place accents on -é, -ó, -í, -ió in preterite endings.',
            examinerTip: 'Adding "Lo pasé bomba" (I had a blast) or "Fue inolvidable" elevates personal narrative essays.',
          },
        ],
        flashcards: [
          { id: 'fc_spa2_1', topicId: 'spa_2_1', category: 'Formula', front: 'What is "I went" and "we went" in the Spanish preterite?', back: 'Fui (I went) and fuimos (we went) — irregular preterite of ir/ser.' },
          { id: 'fc_spa2_2', topicId: 'spa_2_1', category: 'Application', front: 'Translate "When I was young, I used to play tennis".', back: 'Cuando era joven, jugaba (o solía jugar) al tenis.' },
        ],
        questions: [
          {
            id: 'q_spa2_1', topicId: 'spa_2_1', unitId: 'spa_u2', difficulty: 'Core',
            question: 'Complete: "El verano pasado, mis padres y yo _____ a Valencia." (ir)',
            options: ['vamos', 'fuimos', 'íbamos', 'fueron'], correctIndex: 1,
            explanation: 'Specific completed trip ("el verano pasado") + "mis padres y yo" (nosotros) = "fuimos".', marks: 2,
          },
          {
            id: 'q_spa2_2', topicId: 'spa_2_1', unitId: 'spa_u2', difficulty: 'Core',
            question: 'Which sentence correctly means "Yesterday she studied for two hours"?',
            options: [
              'Ayer ella estudio dos horas.',
              'Ayer ella estudió dos horas.',
              'Ayer ella estudiaba mañana.',
              'Ayer ella estudia dos horas.',
            ],
            correctIndex: 1,
            explanation: '3rd person singular regular -ar preterite ends in "-ó" with an acute accent.', marks: 1,
          },
          {
            id: 'q_spa2_3', topicId: 'spa_2_1', unitId: 'spa_u2', difficulty: 'Extended',
            question: 'Which is the preterite "yo" form of "tener"?',
            options: ['tení', 'tuve', 'tengo', 'tenía'], correctIndex: 1,
            explanation: 'Tener has an irregular preterite stem "tuv-" with unaccented endings: tuve.', marks: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'spa_u3',
    number: 3,
    title: 'Future, Conditional & Subjunctive Triggers',
    description: 'Ir a + infinitive, simple future, conditionals & high-level writing structures.',
    topics: [
      {
        id: 'spa_3_1',
        unitId: 'spa_u3',
        code: 'SP3',
        title: 'Future, Conditional & Complex Writing Idioms',
        subtitle: 'Voy a + inf, irregular stems (tendr-, har-, podr-) & "ojalá / espero que"',
        estimatedMinutes: 14,
        learningObjectives: [
          'Express future plans using both "ir a + infinitive" and the simple future (-é, -ás, -á...).',
          'Use conditional expressions ("me gustaría", "sería ideal") accurately.',
          'Introduce set subjunctive phrases such as "cuando sea mayor" or "para que sea...".',
        ],
        keyTerms: [
          { term: 'Near Future', definition: 'Present tense of "ir" (voy, vas, va, vamos, vais, van) + a + infinitive.' },
          { term: 'Para + Infinitive', definition: '"In order to..." — high-value connector linking actions to purposes without needing extra conjugation.' },
        ],
        notes: [
          {
            heading: 'Top-Grade Spanish Connectors & Timeframes',
            summary: 'Blend "sin embargo" (however), "por un lado / por otro lado" (on one hand / on the other hand), and "lo bueno es que..." (the good thing is that...) to structure balanced paragraphs.',
          },
        ],
        flashcards: [
          { id: 'fc_spa3_1', topicId: 'spa_3_1', category: 'Formula', front: 'How do you translate "I will have" (tener) and "I will do" (hacer) in the simple future?', back: 'Tendré (tener) and haré (hacer).' },
          { id: 'fc_spa3_2', topicId: 'spa_3_1', category: 'Application', front: 'What does "cuando sea mayor" mean?', back: 'When I am older (uses subjunctive "sea" after "cuando" for a future event).' },
        ],
        questions: [
          {
            id: 'q_spa3_1', topicId: 'spa_3_1', unitId: 'spa_u3', difficulty: 'Core',
            question: 'Choose the right near-future phrase: "Mañana _____ visitar el museo." (nosotros)',
            options: ['vamos a', 'fuimos a', 'iremos a', 'ibamos a'], correctIndex: 0,
            explanation: '"Ir a + infinitive" for nosotros is "vamos a".', marks: 1,
          },
          {
            id: 'q_spa3_2', topicId: 'spa_3_1', unitId: 'spa_u3', difficulty: 'Extended',
            question: 'Which sentence uses the conditional ("would be") correctly?',
            options: [
              'Sería genial viajar por Sudamérica.',
              'Soy genial viajar por Sudamérica.',
              'Fui genial viajar por Sudamérica.',
              'Era genial viajar por Sudamérica mañana.',
            ],
            correctIndex: 0,
            explanation: '"Sería" is the conditional form of "ser" meaning "it would be".', marks: 2,
          },
          {
            id: 'q_spa3_3', topicId: 'spa_3_1', unitId: 'spa_u3', difficulty: 'Extended',
            question: 'Complete: "En el futuro, nosotros _____ menos energía." (consumir - simple future)',
            options: ['consumimos', 'consumiremos', 'consumíamos', 'consumieron'], correctIndex: 1,
            explanation: 'Simple future adds "-emos" directly onto the infinitive: "consumiremos".', marks: 2,
          },
        ],
      },
    ],
  },
];
