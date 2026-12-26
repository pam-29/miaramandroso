export function paidToday(weight: number, pricePerKilo: number): number {
    return weight * pricePerKilo;
}

export function valueAtHarvest(weight: number, harvestPriceKg: number): number {
    return weight * harvestPriceKg;
}

export function netGain(valueHarvest: number, amountPaid: number): number {
    return valueHarvest - amountPaid;
}

export function guaranteedContract(gain: number, amountPaid: number): number {
    const guaranteedValue = (gain / amountPaid) * 100;
    return Math.floor(guaranteedValue * 100) / 100;
}
