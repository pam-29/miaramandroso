import { describe, it, expect } from 'vitest';
import { paidToday, valueAtHarvest } from '../simulator';

describe('paidToday', () => {
    it('multiplies the weight by the price per kilo', () => {
        expect(paidToday(500, 1200)).toBe(600000);
    });
});

describe('valueAtHarvest', () => {
    it('multiplies the weight by the harvest price per kilo', () => {
        expect(valueAtHarvest(500, 1700)).toBe(850000);
    });
});
