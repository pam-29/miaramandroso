import { describe, it, expect } from 'vitest';
import { paidToday } from '../simulator';

describe('paidToday', () => {
    it('multiplies the weight by the price per kilo', () => {
        expect(paidToday(500, 1200)).toBe(600000);
    });
});
