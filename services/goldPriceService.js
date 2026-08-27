import fs from "fs/promises";

const goldPricePath = "./data/goldPrice.json";

export const getGoldPrices = async () => {
  const data = await fs.readFile(goldPricePath, "utf-8");

  return JSON.parse(data);
};
