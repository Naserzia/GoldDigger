import fs from "node:fs/promises";

export const saveInvestment = async investment => {
  try {
    const fileData = await fs.readFile("./data/investment.json", "utf-8");

    const investments = JSON.parse(fileData);

    investments.push(investment);

    await fs.writeFile(
      "./data/investment.json",
      JSON.stringify(investments, null, 2),
    );
  } catch (error) {
    console.error(error);
    throw error;
  }
};
