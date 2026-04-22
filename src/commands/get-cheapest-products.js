import { readJsonFile } from "../services/file.service.js";
import { getCheapestProducts } from "../services/product.service.js";
import { PRODUCTS_PATH } from "../config/paths.js";

export async function getCheapestProductsCommand() {
  const products = await readJsonFile(PRODUCTS_PATH);

  const result = getCheapestProducts(products, 10);

  console.log('\n=== PRODUTOS ===\n');

  const tableData = Object.fromEntries(
    result.map((p, i) => [
      `#${i + 1}`,
      {
        Nome: p.name,
        Preço: Number(p.finalPrice ?? 0).toFixed(2),
      }
    ])
  );

  console.table(tableData);

  console.log('\n=== DETALHES ===\n');

  result.forEach((p, i) => {
    console.log(`\n[${i + 1}] ${p.name}`);
    console.log(`Preço: R$ ${Number(p.finalPrice ?? 0).toFixed(2)}`);
    console.log(`Link: ${p.link}`);
  });
  
}