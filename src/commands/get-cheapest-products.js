import { readJsonFile } from "../services/file.service.js";
import { getCheapestProducts } from "../services/product.service.js";
import { PRODUCTS_PATH } from "../config/paths.js";

export async function getCheapestProductsCommand() {
  const products = await readJsonFile(PRODUCTS_PATH);

  const result = getCheapestProducts(products, 10);

  console.log("result", result);

  console.table(
    result.map(p => ({
      name: p.name,
      finalPrice: p.finalPrice.toFixed(2)
    }))
  );
}