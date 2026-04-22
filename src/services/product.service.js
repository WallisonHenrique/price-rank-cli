import { calculateFinalPrice } from "../utils/price-calculator.js";

export function getCheapestProducts(products, limit = 10) {
  return products
    .map(p => ({
      ...p,
      finalPrice: calculateFinalPrice(p)
    }))
    .sort((a, b) => a.finalPrice - b.finalPrice)
    .slice(0, limit);
}