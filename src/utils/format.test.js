import { describe, it, expect } from 'vitest';
import { formatCurrency, formatDate, truncate, roundNumber } from './format';

describe('formatCurrency', () => {
    it('should format number with VND currency by default', () => {
        expect(formatCurrency(1000000)).toBe('1.000.000 VND');
    });

    it('should format number with custom currency', () => {
        expect(formatCurrency(1000, 'USD')).toBe('1.000 USD');
    });

    it('should handle zero', () => {
        expect(formatCurrency(0)).toBe('0 VND');
    });

    it('should handle small numbers', () => {
        expect(formatCurrency(999)).toBe('999 VND');
    });

    it('should handle large numbers', () => {
        expect(formatCurrency(1000000000)).toBe('1.000.000.000 VND');
    });
});

describe('formatDate', () => {
    it('should return dash for null/undefined', () => {
        expect(formatDate(null)).toBe('—');
        expect(formatDate(undefined)).toBe('—');
        expect(formatDate('')).toBe('—');
    });

    it('should format date string in Vietnamese locale', () => {
        const result = formatDate('2026-03-20');
        expect(result).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/);
    });

    it('should format Date object', () => {
        const result = formatDate(new Date('2026-03-20'));
        expect(result).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/);
    });

    it('should handle ISO date string', () => {
        const result = formatDate('2026-01-15T10:30:00Z');
        expect(result).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/);
    });
});

describe('truncate', () => {
    it('should return original text if shorter than maxLength', () => {
        expect(truncate('short', 30)).toBe('short');
    });

    it('should truncate text longer than maxLength with ellipsis', () => {
        expect(truncate('this is a very long text', 10)).toBe('this is a ...');
    });

    it('should use default maxLength of 30', () => {
        const longText = 'a'.repeat(50);
        const result = truncate(longText);
        expect(result.endsWith('...')).toBe(true);
        expect(result.length).toBe(33); // 30 chars + 3 dots = 33
    });

    it('should handle empty string', () => {
        expect(truncate('', 10)).toBe('');
    });

    it('should handle null/undefined', () => {
        expect(truncate(null, 10)).toBe(null);
        expect(truncate(undefined, 10)).toBe(undefined);
    });

    it('should handle exact maxLength', () => {
        expect(truncate('exactly10c', 10)).toBe('exactly10c');
    });
});

describe('roundNumber', () => {
    it('should round to nearest thousand', () => {
        expect(roundNumber(1234)).toBe(1000);
        expect(roundNumber(5678)).toBe(6000);
    });

    it('should keep exact thousands unchanged', () => {
        expect(roundNumber(2000)).toBe(2000);
        expect(roundNumber(5000)).toBe(5000);
    });

    it('should handle zero', () => {
        expect(roundNumber(0)).toBe(0);
    });

    it('should handle small numbers less than 1000', () => {
        // 500 rounds up to 1000, 999 rounds up to 1000
        expect(roundNumber(500)).toBe(1000);
        expect(roundNumber(999)).toBe(1000);
    });

    it('should handle large numbers', () => {
        expect(roundNumber(1234567)).toBe(1235000);
    });
});
