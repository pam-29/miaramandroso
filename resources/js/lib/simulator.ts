export function paidToday(weight: number, pricePerKilo: number): number {
    return weight * pricePerKilo;
}

export function valueAtHarvest(weight: number, harvestPriceKg: number): number {
    return weight * harvestPriceKg;
}
