import type { Subject } from '../types';

const COURSE_CODE = /^[a-z][a-z0-9.-]{0,14}?(?:\s+(?:fit|elect|elec))?\s*\d+[a-z]?(?:\.\d+)?$/i;

function rowDelimiter(line: string): string | null {
  if (line.includes('\t')) return '\t';
  if (line.lastIndexOf(',') > line.lastIndexOf(' - ')) return ',';
  if (line.includes(' - ')) return ' - ';
  return /-\s*\d/.test(line) ? '-' : null;
}

function isUnitsField(value: string | undefined): boolean {
  return !!value && Number.isFinite(Number(value));
}

function parseCourseLine(line: string): Subject {
  const delimiter = rowDelimiter(line);
  if (!delimiter) {
    const isCodeOnly = line === line.toUpperCase() && COURSE_CODE.test(line);
    return { code: isCodeOnly ? line : '', name: isCodeOnly ? '' : line, units: 0, grade: '' };
  }

  const fields = line.split(delimiter).map(field => field.trim());
  const hasCode = !isUnitsField(fields[1])
    && (COURSE_CODE.test(fields[0]) || (delimiter === '\t' && fields.length >= 4));
  const code = hasCode ? fields.shift() ?? '' : '';
  const hasGrade = fields.length >= 3 && (hasCode || isUnitsField(fields.at(-2)));
  const grade = hasGrade ? fields.pop() ?? '' : '';
  const hasUnits = fields.length > 1 && (hasCode || isUnitsField(fields.at(-1)));
  const units = hasUnits ? Number(fields.pop()) || 0 : 0;
  const joinWith = delimiter === '\t' ? ' ' : delimiter === ',' ? ', ' : ' - ';
  return { code, name: fields.join(joinWith), units, grade };
}

/** Reads course-name rows and retains leading course codes from older paste formats. */
export function parseBulkPasteCourses(text: string): Subject[] {
  return text.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(parseCourseLine);
}
