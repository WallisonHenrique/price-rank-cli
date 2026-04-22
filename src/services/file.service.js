import fs from "fs/promises";

export async function readJsonFile(path) {
  const file = await fs.readFile(path, "utf-8");
  return JSON.parse(file);
}