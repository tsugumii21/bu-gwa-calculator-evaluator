import { describe, expect, it } from 'vitest';

import { buildCalculationReport, type CalculationMode } from '../../../core/calculation-report';
import { chooseResultQuote, getResultQuotes } from '../result-quotes';

function makeReport(grades: string[], isMidyear = false) {
  return buildCalculationReport([{
    id: 'term',
    title: isMidyear ? 'Midyear' : 'First semester',
    isMidyear,
    underload: false,
    computed: true,
    subjects: grades.map(grade => ({ code: '', name: 'Sample course', grade, units: 3 })),
  }]);
}

const cases: { mode: CalculationMode; grades: string[]; isMidyear?: boolean; opening: string }[] = [
  { mode: 'gwa', grades: ['1.4'], opening: 'This was an exceptional semester.' },
  { mode: 'gwa', grades: ['1.6'], opening: 'This is a strong result.' },
  { mode: 'gwa', grades: ['2.5'], opening: 'Passing your courses is worth acknowledging.' },
  { mode: 'gwa', grades: ['4.0'], opening: 'It’s okay to feel disappointed.' },
  { mode: 'gwa', grades: ['1.4', 'INC'], opening: 'Some grades are still missing.' },
  { mode: 'gwa', grades: ['1.4'], isMidyear: true, opening: 'Midyear moves quickly.' },
  { mode: 'latin', grades: ['1.2'], opening: 'Your cumulative GWA is in the highest honors range.' },
  { mode: 'latin', grades: ['1.4'], opening: 'Your record is in the Magna Cum Laude range.' },
  { mode: 'latin', grades: ['1.6', 'INC'], opening: 'Your cumulative GWA falls in the Cum Laude range.' },
  { mode: 'latin', grades: ['1.8'], opening: 'If you hoped for a different result,' },
];

describe('result quotes', () => {
  it.each(cases)('matches the result group beginning with "$opening"', ({ mode, grades, isMidyear, opening }) => {
    const quotes = getResultQuotes(mode, makeReport(grades, isMidyear));
    expect(quotes).toHaveLength(5);
    expect(quotes?.[0]?.startsWith(opening)).toBe(true);
  });

  it('selects another quote from the same group when recomputing', () => {
    const quotes = getResultQuotes('latin', makeReport(['1.6']))!;
    const previous = quotes[0];
    const selected = chooseResultQuote(quotes, previous);
    expect(quotes).toContain(selected);
    expect(selected).not.toBe(previous);
  });
});
