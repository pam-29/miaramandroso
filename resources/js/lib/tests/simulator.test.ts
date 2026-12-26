import { describe, it, expect } from 'vitest';
import {
    paidToday,
    valueAtHarvest,
    netGain,
    guaranteedContract,
} from '../simulator';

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
    it('calculates the difference between the amount paid today and the value at harvest', () => {
        expect(netGain(850000, 600000)).toBe(250000);
    });
});

describe('guaranteedContract', () => {
    it('divides the net gain by the amount paid today multiply by 100', () => {
        expect(guaranteedContract(250000, 600000)).toBe(41.66);
    });
});
