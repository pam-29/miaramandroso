import { describe, it, expect } from 'vitest';
import { paidToday, valueAtHarvest, netGain } from '../simulator';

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

describe('netGain', () => {
    it('calculate the difference between the amount paid today and the value at Harvest', () => {
        expect(netGain(850000, 600000)).toBe(250000);
    });
});
