function findLowStockItems(quantities: number[], threshold: number): number[] {

    return quantities.filter(quantity => quantity < threshold);
}

console.log("--- Part 1 Test ---");
console.log(findLowStockItems([20, 5, 12, 8, 30], 10)); 