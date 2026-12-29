import { UNITS_1_TO_3 } from './syllabus';
import { UNITS_4_TO_6 } from './syllabusPart2';
import { ADD_MATHS_UNITS, MATHS_UNITS } from './full/mathsFull';
import { CHEMISTRY_UNITS } from './full/chemistryFull';
import {
  BIOLOGY_UNITS,
  COMBINED_SCIENCE_UNITS,
  PHYSICS_UNITS,
} from './full/sciencesFull';
import { CS_UNITS, ICT_UNITS } from './full/techFull';
import { ACCOUNTING_UNITS, ECONOMICS_UNITS } from './full/commerceFull';
import { ENGLISH_UNITS, ESL_UNITS, LITERATURE_UNITS } from './full/englishFull';
import {
  ENVIRONMENTAL_MGMT_UNITS,
  GEOGRAPHY_UNITS,
  GLOBAL_PERSPECTIVES_UNITS,
  HISTORY_UNITS,
} from './full/humanitiesFull';
import { FRENCH_UNITS, SPANISH_UNITS } from './full/languagesFull';
import { BIOLOGY_ENRICHMENT } from './full/enrichment/biologyEnrich';
import { MATHS_ENRICHMENT } from './full/enrichment/mathsEnrich';
import { ENGLISH_ENRICHMENT } from './full/enrichment/englishEnrich';
import { CHEMISTRY_ENRICHMENT } from './full/enrichment/chemistryEnrich';
import { PHYSICS_ENRICHMENT } from './full/enrichment/physicsEnrich';
import { CS_ENRICHMENT } from './full/enrichment/csEnrich';
import type {
  FlashcardItem,
  RevisionBlock,
  QuizQuestion,
  SubjectKey,
  SyllabusTopic,
  SyllabusUnit,
} from '../types/study';

const ACTIVE_ENRICHMENTS: Record<string, RevisionBlock[]> = {
  ...BIOLOGY_ENRICHMENT,
  ...MATHS_ENRICHMENT,
  ...ENGLISH_ENRICHMENT,
  ...CHEMISTRY_ENRICHMENT,
  ...PHYSICS_ENRICHMENT,
  ...CS_ENRICHMENT,
};

function applyEnrichment(units: SyllabusUnit[]): SyllabusUnit[] {
  return units.map((unit) => ({
    ...unit,
    topics: unit.topics.map((topic) => {
      const extra = ACTIVE_ENRICHMENTS[topic.id];
      if (!extra || extra.length === 0) return topic;
      return {
        ...topic,
        notes: [...topic.notes, ...extra],
      };
    }),
  }));
}

export const BUSINESS_UNITS: SyllabusUnit[] = [...UNITS_1_TO_3, ...UNITS_4_TO_6];

export const SUBJECT_UNITS_MAP: Record<SubjectKey, SyllabusUnit[]> = {
  maths: applyEnrichment(MATHS_UNITS),
  add_maths: applyEnrichment(ADD_MATHS_UNITS),
  english: applyEnrichment(ENGLISH_UNITS),
  esl: applyEnrichment(ESL_UNITS),
  literature: applyEnrichment(LITERATURE_UNITS),
  biology: applyEnrichment(BIOLOGY_UNITS),
  chemistry: applyEnrichment(CHEMISTRY_UNITS),
  physics: applyEnrichment(PHYSICS_UNITS),
  combined_science: COMBINED_SCIENCE_UNITS,
  cs: applyEnrichment(CS_UNITS),
  ict: ICT_UNITS,
  business: BUSINESS_UNITS,
  economics: ECONOMICS_UNITS,
  accounting: ACCOUNTING_UNITS,
  geography: GEOGRAPHY_UNITS,
  history: HISTORY_UNITS,
  global_perspectives: GLOBAL_PERSPECTIVES_UNITS,
  environmental_mgmt: ENVIRONMENTAL_MGMT_UNITS,
  french: FRENCH_UNITS,
  spanish: SPANISH_UNITS,
};

export const SYLLABUS_UNITS: SyllabusUnit[] = BUSINESS_UNITS;

export const ALL_UNITS: SyllabusUnit[] = Object.values(SUBJECT_UNITS_MAP).flat();

export const ALL_TOPICS: SyllabusTopic[] = ALL_UNITS.flatMap((u) => u.topics);

export const ALL_FLASHCARDS: FlashcardItem[] = ALL_TOPICS.flatMap((t) => t.flashcards);

export const ALL_QUESTIONS: QuizQuestion[] = ALL_TOPICS.flatMap((t) => t.questions);

export function getUnitsForSubject(subject: SubjectKey): SyllabusUnit[] {
  return SUBJECT_UNITS_MAP[subject] ?? BUSINESS_UNITS;
}

export function getTopicsForSubject(subject: SubjectKey): SyllabusTopic[] {
  return getUnitsForSubject(subject).flatMap((u) => u.topics);
}

export function getFlashcardsForSubject(subject: SubjectKey): FlashcardItem[] {
  return getTopicsForSubject(subject).flatMap((t) => t.flashcards);
}

export function getQuestionsForSubject(subject: SubjectKey): QuizQuestion[] {
  return getTopicsForSubject(subject).flatMap((t) => t.questions);
}

export function getTopicById(topicId: string): SyllabusTopic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getUnitById(unitId: string): SyllabusUnit | undefined {
  return ALL_UNITS.find((u) => u.id === unitId);
}

export function getSubjectForTopicId(topicId: string): SubjectKey {
  for (const [key, units] of Object.entries(SUBJECT_UNITS_MAP)) {
    if (units.some((u) => u.topics.some((t) => t.id === topicId))) {
      return key as SubjectKey;
    }
  }
  return 'business';
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Generates a deterministic 5-question Daily Practice challenge for a given YYYY-MM-DD date.
 * When subject === 'all', pulls across the student's enrolled subjects (or all 20 if none passed).
 */
export function getDailyPracticeQuestions(
  dateStr: string = getTodayDateString(),
  subject: SubjectKey | 'all' = 'all',
  enrolledSubjects?: SubjectKey[]
): QuizQuestion[] {
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) {
    seed = (seed * 31 + dateStr.charCodeAt(i)) >>> 0;
  }

  const allowedKeys =
    enrolledSubjects && enrolledSubjects.length > 0
      ? enrolledSubjects
      : (Object.keys(SUBJECT_UNITS_MAP) as SubjectKey[]);

  const pool =
    subject === 'all'
      ? allowedKeys.flatMap((sk) => getQuestionsForSubject(sk))
      : getQuestionsForSubject(subject);
  const picked: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  if (subject === 'all') {
    for (let idx = 0; idx < 5; idx++) {
      const sk = allowedKeys[(seed + idx * 3) % allowedKeys.length];
      const sq = getQuestionsForSubject(sk);
      const chosen = sq[(seed + idx * 7) % sq.length];
      if (chosen && !usedIds.has(chosen.id)) {
        usedIds.add(chosen.id);
        picked.push({ ...chosen, subjectKey: sk });
      }
    }
  } else {
    for (let idx = 0; idx < Math.min(5, pool.length); idx++) {
      const chosen = pool[(seed + idx * 5) % pool.length];
      if (chosen && !usedIds.has(chosen.id)) {
        usedIds.add(chosen.id);
        picked.push({ ...chosen, subjectKey: subject });
      }
    }
  }

  for (const q of pool) {
    if (picked.length >= 5) break;
    if (!usedIds.has(q.id)) {
      usedIds.add(q.id);
      picked.push(q);
    }
  }

  return picked;
}

export function computeLevelFromPoints(points: number): {
  level: number;
  title: string;
  currentLevelMin: number;
  nextLevelMin: number;
} {
  const tiers = [
    { level: 1, title: 'New Recruit', min: 0 },
    { level: 2, title: 'Junior Scholar', min: 150 },
    { level: 3, title: 'Honours Candidate', min: 400 },
    { level: 4, title: 'Distinction Fellow', min: 800 },
    { level: 5, title: 'Top-Set Strategist', min: 1400 },
    { level: 6, title: 'IGCSE Laureate', min: 2200 },
  ];

  let active = tiers[0];
  let nextMin = tiers[1].min;
  for (let i = 0; i < tiers.length; i++) {
    if (points >= tiers[i].min) {
      active = tiers[i];
      nextMin = tiers[i + 1]?.min ?? tiers[i].min + 1000;
    }
  }

  return {
    level: active.level,
    title: active.title,
    currentLevelMin: active.min,
    nextLevelMin: nextMin,
  };
}
