import { describe, expect, it } from 'vitest';

import { parseBulkPasteCourses } from '../bulk-paste';

describe('Bulk Paste course rows', () => {
  it.each([
    'Computer Programming - 3 - 1.5',
    'Computer Programming\t3\t1.5',
    'Computer Programming, 3, 1.5',
  ])('reads name, units and grade from %s', line => {
    expect(parseBulkPasteCourses(line)).toEqual([{ code: '', name: 'Computer Programming', units: 3, grade: '1.5' }]);
  });

  it.each([
    'CS 111 - Computer Programming - 3 - 1.5',
    'CS 111\tComputer Programming\t3\t1.5',
    'CS 111, Computer Programming, 3, 1.5',
  ])('retains a leading legacy code from %s', line => {
    expect(parseBulkPasteCourses(line)).toEqual([{ code: 'CS 111', name: 'Computer Programming', units: 3, grade: '1.5' }]);
  });

  it('keeps digits in course names and accepts pending grades with zero units', () => {
    expect(parseBulkPasteCourses('Training 1 - 0\nNSTP 1 - Civic Welfare - 0')).toEqual([
      { code: '', name: 'Training 1', units: 0, grade: '' },
      { code: 'NSTP 1', name: 'Civic Welfare', units: 0, grade: '' },
    ]);
  });

  it('keeps separators inside a name and preserves an invalid grade for review', () => {
    expect(parseBulkPasteCourses('Computing - Lab - 2 - TBD')).toEqual([
      { code: '', name: 'Computing - Lab', units: 2, grade: 'TBD' },
    ]);
  });

  it('uses the field separator after the course name when the name contains punctuation', () => {
    expect(parseBulkPasteCourses('CS 111, Computing - Lab, 2, 1.4\nArt, Culture and Design - 3 - 1.5')).toEqual([
      { code: 'CS 111', name: 'Computing - Lab', units: 2, grade: '1.4' },
      { code: '', name: 'Art, Culture and Design', units: 3, grade: '1.5' },
    ]);
  });
});
