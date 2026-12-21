import type { SyllabusUnit } from '../../types/study';
import { CHEMISTRY_PART1_UNITS } from './chemistryPart1';
import { CHEMISTRY_PART2_UNITS } from './chemistryPart2';

export const CHEMISTRY_UNITS: SyllabusUnit[] = [
  ...CHEMISTRY_PART1_UNITS,
  ...CHEMISTRY_PART2_UNITS,
];
