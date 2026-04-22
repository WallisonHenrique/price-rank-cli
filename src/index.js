import { getCheapestProductsCommand } from "./commands/get-cheapest-products.js";
// import { runScraperCommand } from "./commands/run-scraper.js";

const command = process.argv[2];

switch (command) {
  case "top":
    await getCheapestProductsCommand();
    break;

//   case "scrape":
//     await runScraperCommand();
//     break;

//   case "refresh":
//     await runScraperCommand();
//     await getCheapestProductsCommand();
//     break;

  default:
    console.log("Commands: top -> Em breve: scrape | refresh");
}