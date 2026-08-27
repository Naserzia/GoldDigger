import { getGoldPrices } from "../services/goldPriceService.js";

export const handleGetGoldPrice = async (req, res) => {
  try {
    const goldPrice = await getGoldPrices();

    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(JSON.stringify(goldPrice));
  } catch (error) {
    console.error(error);
    res.writeHead(500, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Failed to get gold prices",
      }),
    );
  }
};
