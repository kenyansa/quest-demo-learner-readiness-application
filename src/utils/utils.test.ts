import { expect, it } from 'vitest';
import { formatDueDate, formatMonthYear } from './utils';

it('formats dates without shifting the day', () => {
  expect(formatDueDate('2027-02-26')).toBe('26 Feb');
  expect(formatMonthYear('2027-11-01')).toBe('Nov 2027');
});
