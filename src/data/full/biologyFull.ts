import type { SyllabusUnit } from '../../types/study';
import { BIOLOGY_PART1_UNITS } from './biologyPart1';
import { BIOLOGY_PART2_UNITS } from './biologyPart2';

export const BIOLOGY_UNITS: SyllabusUnit[] = [
  ...BIOLOGY_PART1_UNITS,
  ...BIOLOGY_PART2_UNITS,
];
