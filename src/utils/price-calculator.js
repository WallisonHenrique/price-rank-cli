export function calculateFinalPrice(product) {
  const price = product.price;
  const cashback = price * (Number(product.cashback) / 100);

  return price - cashback;
}