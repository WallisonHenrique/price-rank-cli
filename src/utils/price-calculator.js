export function calculateFinalPrice(product) {
  const price = product.preco;
  const cashback = price * (Number(product.cashback) / 100);

  console.log("product: ", product, "\n price: ", price)
  return price - cashback;
}