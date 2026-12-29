import type { ExamBoard, SubjectCatalogItem, SubjectKey } from '../types/study';

export const SUBJECTS_CATALOG: SubjectCatalogItem[] = [
  {
    key: 'maths',
    name: 'Mathematics',
    caieCode: '0580',
    caieOLevelCode: '4024',
    edxCode: '4MA1',
    description: 'Number, algebra, geometry, trigonometry, probability, statistics, and vectors.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Short-Answer (Core)' },
      { id: '2', label: 'Paper 2', description: 'Short-Answer (Extended)' },
      { id: '3', label: 'Paper 3', description: 'Structured (Core)' },
      { id: '4', label: 'Paper 4', description: 'Structured (Extended)' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Paper 1H / 1F (4MA1)' },
      { id: '2', label: 'Paper 2', description: 'Paper 2H / 2F (4MA1)' },
    ],
  },
  {
    key: 'add_maths',
    name: 'Additional Mathematics',
    caieCode: '0606',
    caieOLevelCode: '4037',
    edxCode: '4PM1',
    description: 'Functions, quadratics, surds, logarithms, circular measure, calculus, and kinematics.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Paper 1 (Non-Calculator / Structured)' },
      { id: '2', label: 'Paper 2', description: 'Paper 2 (Structured Extended)' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Further Pure Mathematics Paper 1 (4PM1/01)' },
      { id: '2', label: 'Paper 2', description: 'Further Pure Mathematics Paper 2 (4PM1/02)' },
    ],
  },
  {
    key: 'english',
    name: 'First Language English',
    caieCode: '0500',
    edxCode: '4EA1',
    description: 'Reading comprehension, summary, writer’s effect, directed writing, and composition.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Reading (with Insert)', hasInsert: true },
      { id: '2', label: 'Paper 2', description: 'Directed Writing & Composition', hasInsert: true },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Non-fiction Texts & Transactional Writing' },
      { id: '2', label: 'Paper 2', description: 'Poetry, Prose Texts & Imaginative Writing' },
    ],
  },
  {
    key: 'esl',
    name: 'English as a Second Language',
    caieCode: '0510',
    caieOLevelCode: '0511',
    edxCode: '4ES1',
    description: 'Reading comprehension, note-making, summary, email/article writing, and listening skills.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Reading & Writing' },
      { id: '2', label: 'Paper 2', description: 'Listening' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Reading & Writing (4ES1/01)' },
      { id: '2', label: 'Paper 2', description: 'Listening (4ES1/02)' },
    ],
  },
  {
    key: 'literature',
    name: 'Literature in English',
    caieCode: '0475',
    caieOLevelCode: '2010',
    edxCode: '4ET1',
    description: 'Unseen poetry and prose analysis, set drama, character voice, and literary essay structure.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Poetry and Prose' },
      { id: '2', label: 'Paper 2', description: 'Drama' },
      { id: '3', label: 'Paper 3', description: 'Drama (Open Text)' },
      { id: '4', label: 'Paper 4', description: 'Unseen' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Poetry & Modern Prose (4ET1/01)' },
      { id: '2', label: 'Paper 2', description: 'Modern Drama & Literary Heritage (4ET1/02)' },
    ],
  },
  {
    key: 'biology',
    name: 'Biology',
    caieCode: '0610',
    caieOLevelCode: '5090',
    edxCode: '4BI1',
    description: 'Cells, enzymes, nutrition, respiration, transport, coordination, genetics & ecology.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Multiple Choice (Core)' },
      { id: '2', label: 'Paper 2', description: 'Multiple Choice (Extended)' },
      { id: '3', label: 'Paper 3', description: 'Theory (Core)' },
      { id: '4', label: 'Paper 4', description: 'Theory (Extended)' },
      { id: '5', label: 'Paper 5', description: 'Practical Test' },
      { id: '6', label: 'Paper 6', description: 'Alternative to Practical' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1B', description: 'Biology Paper 1B (4BI1)' },
      { id: '2', label: 'Paper 2B', description: 'Biology Paper 2B (4BI1)' },
    ],
  },
  {
    key: 'chemistry',
    name: 'Chemistry',
    caieCode: '0620',
    caieOLevelCode: '5070',
    edxCode: '4CH1',
    description: 'Atomic structure, bonding, stoichiometry, energetics, rates, acids, metals & organics.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Multiple Choice (Core)' },
      { id: '2', label: 'Paper 2', description: 'Multiple Choice (Extended)' },
      { id: '3', label: 'Paper 3', description: 'Theory (Core)' },
      { id: '4', label: 'Paper 4', description: 'Theory (Extended)' },
      { id: '5', label: 'Paper 5', description: 'Practical Test' },
      { id: '6', label: 'Paper 6', description: 'Alternative to Practical' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1C', description: 'Chemistry Paper 1C (4CH1)' },
      { id: '2', label: 'Paper 2C', description: 'Chemistry Paper 2C (4CH1)' },
    ],
  },
  {
    key: 'physics',
    name: 'Physics',
    caieCode: '0625',
    caieOLevelCode: '5054',
    edxCode: '4PH1',
    description: 'Forces, motion, thermal physics, waves, electricity, magnetism, nuclear, and space.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Multiple Choice (Core)' },
      { id: '2', label: 'Paper 2', description: 'Multiple Choice (Extended)' },
      { id: '3', label: 'Paper 3', description: 'Theory (Core)' },
      { id: '4', label: 'Paper 4', description: 'Theory (Extended)' },
      { id: '5', label: 'Paper 5', description: 'Practical Test' },
      { id: '6', label: 'Paper 6', description: 'Alternative to Practical' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1P', description: 'Physics Paper 1P (4PH1)' },
      { id: '2', label: 'Paper 2P', description: 'Physics Paper 2P (4PH1)' },
    ],
  },
  {
    key: 'combined_science',
    name: 'Combined Science',
    caieCode: '0653',
    caieOLevelCode: '5129',
    edxCode: '4SD0',
    description: 'Integrated core biology, chemistry, and physics topics for single and double award.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Multiple Choice (Core)' },
      { id: '2', label: 'Paper 2', description: 'Multiple Choice (Extended)' },
      { id: '3', label: 'Paper 3', description: 'Theory (Core)' },
      { id: '4', label: 'Paper 4', description: 'Theory (Extended)' },
      { id: '5', label: 'Paper 5', description: 'Practical Test' },
      { id: '6', label: 'Paper 6', description: 'Alternative to Practical' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1B', description: 'Double Award Biology (4SD0/1B)' },
      { id: '2', label: 'Paper 1C', description: 'Double Award Chemistry (4SD0/1C)' },
      { id: '3', label: 'Paper 1P', description: 'Double Award Physics (4SD0/1P)' },
    ],
  },
  {
    key: 'cs',
    name: 'Computer Science',
    caieCode: '0478',
    caieOLevelCode: '2210',
    edxCode: '4CP0',
    description: 'Binary, hardware, networks, cybersecurity, algorithms, pseudocode, SQL & logic gates.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Computer Systems' },
      { id: '2', label: 'Paper 2', description: 'Algorithms, Programming & Logic' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Principles of Computer Science (4CP0/01)' },
      { id: '2', label: 'Paper 2', description: 'Application of Computational Thinking (4CP0/02)' },
    ],
  },
  {
    key: 'ict',
    name: 'Information & Communication Technology (ICT)',
    caieCode: '0417',
    edxCode: '4IT1',
    description: 'Hardware, networks, IT security, systems life cycle, spreadsheets, databases & web.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Theory' },
      { id: '2', label: 'Paper 2', description: 'Document Production, Databases & Presentations' },
      { id: '3', label: 'Paper 3', description: 'Spreadsheets & Website Authoring' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Written Paper (4IT1/01)' },
      { id: '2', label: 'Paper 2', description: 'Practical Paper (4IT1/02)' },
    ],
  },
  {
    key: 'business',
    name: 'Business Studies',
    caieCode: '0450',
    caieOLevelCode: '7115',
    edxCode: '4BS1',
    description: 'Enterprise, people, marketing, operations (tech & sustainability), finance & external influences (CAIE 0450 → 0264 from 2027).',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Short Answer & Data Response (0450 / 0264)' },
      { id: '2', label: 'Paper 2', description: 'Case Study (with Insert)', hasInsert: true },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Investigating Small Businesses (4BS1/01)' },
      { id: '2', label: 'Paper 2', description: 'Investigating Large Businesses (4BS1/02)' },
    ],
  },
  {
    key: 'economics',
    name: 'Economics',
    caieCode: '0455',
    caieOLevelCode: '2281',
    edxCode: '4EC1',
    description: 'Scarcity, supply & demand, market failure, macroeconomics, inflation, trade & development.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Multiple Choice' },
      { id: '2', label: 'Paper 2', description: 'Structured Questions' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Microeconomics & Business Economics (4EC1/01)' },
      { id: '2', label: 'Paper 2', description: 'Macroeconomics & the Global Economy (4EC1/02)' },
    ],
  },
  {
    key: 'accounting',
    name: 'Accounting',
    caieCode: '0452',
    caieOLevelCode: '7707',
    edxCode: '4AC1',
    description: 'Double-entry bookkeeping, trial balance, control accounts, financial statements & ratios.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Multiple Choice' },
      { id: '2', label: 'Paper 2', description: 'Structured Written Paper' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Introduction to Bookkeeping & Accounting (4AC1/01)' },
      { id: '2', label: 'Paper 2', description: 'Financial Statements (4AC1/02)' },
    ],
  },
  {
    key: 'geography',
    name: 'Geography',
    caieCode: '0460',
    caieOLevelCode: '2217',
    edxCode: '4GE1',
    description: 'Population, rivers, coasts, weather & climate, economic development, and map skills.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Geographical Themes' },
      { id: '2', label: 'Paper 2', description: 'Geographical Skills (with Insert)', hasInsert: true },
      { id: '4', label: 'Paper 4', description: 'Alternative to Coursework' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Physical Geography (4GE1/01)' },
      { id: '2', label: 'Paper 2', description: 'Human Geography (4GE1/02)' },
    ],
  },
  {
    key: 'history',
    name: 'History',
    caieCode: '0470',
    caieOLevelCode: '2147',
    edxCode: '4HI1',
    description: '20th-century international relations, Cold War, inter-war treaties, and depth studies.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Structured Questions' },
      { id: '2', label: 'Paper 2', description: 'Document / Source Questions' },
      { id: '4', label: 'Paper 4', description: 'Alternative to Coursework' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Depth Studies (4HI1/01)' },
      { id: '2', label: 'Paper 2', description: 'Investigation & Breadth Studies (4HI1/02)' },
    ],
  },
  {
    key: 'global_perspectives',
    name: 'Global Perspectives',
    caieCode: '0457',
    caieOLevelCode: '2069',
    edxCode: '4GP1',
    description: 'Evaluating evidence, bias, research methodology, global issues & reasoned arguments.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Written Exam (with Insert)', hasInsert: true },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Written Assessment (Global Issues)' },
    ],
  },
  {
    key: 'environmental_mgmt',
    name: 'Environmental Management',
    caieCode: '0680',
    caieOLevelCode: '5014',
    edxCode: '4EM1',
    description: 'Rocks & minerals, energy, agriculture, water, oceans, atmosphere & biodiversity.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Theory' },
      { id: '2', label: 'Paper 2', description: 'Management in Context' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Paper 1 Theory (4EM1/01)' },
      { id: '2', label: 'Paper 2', description: 'Paper 2 Context (4EM1/02)' },
    ],
  },
  {
    key: 'french',
    name: 'French',
    caieCode: '0520',
    caieOLevelCode: '7156',
    edxCode: '4FR1',
    description: 'Everyday activities, personal life, travel, tenses, listening, reading & essay writing.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Listening' },
      { id: '2', label: 'Paper 2', description: 'Reading' },
      { id: '4', label: 'Paper 4', description: 'Writing' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Listening (4FR1/01)' },
      { id: '2', label: 'Paper 2', description: 'Reading & Writing (4FR1/02)' },
    ],
  },
  {
    key: 'spanish',
    name: 'Spanish',
    caieCode: '0530',
    caieOLevelCode: '7160',
    edxCode: '4SP1',
    description: 'Hispanic culture, school & future plans, verb conjugations, reading & written responses.',
    caiePapers: [
      { id: '1', label: 'Paper 1', description: 'Listening' },
      { id: '2', label: 'Paper 2', description: 'Reading' },
      { id: '4', label: 'Paper 4', description: 'Writing' },
    ],
    edxPapers: [
      { id: '1', label: 'Paper 1', description: 'Listening (4SP1/01)' },
      { id: '2', label: 'Paper 2', description: 'Reading & Writing (4SP1/02)' },
    ],
  },
];

export function getSubjectMeta(key: SubjectKey): SubjectCatalogItem {
  return SUBJECTS_CATALOG.find((s) => s.key === key) ?? SUBJECTS_CATALOG[0];
}

export function getSubjectCode(key: SubjectKey, board: ExamBoard): string {
  const meta = getSubjectMeta(key);
  return board === 'EDX' ? meta.edxCode : meta.caieCode;
}
