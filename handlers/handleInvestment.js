import { calculateGoldWeight } from "../utils/calculateGoldWeight.js";
import { getGoldPrices } from "../services/goldPriceService.js";
import { saveInvestment } from "../utils/saveInvestment.js";
import { sendJSONResponse } from "../utils/sendJSONResponse.js";
import { generateId } from "../utils/generateId.js";
import { validateInvestment } from "../utils/validateInvestment.js";
import { investmentEvents } from "../events/investmentEvents.js";

export const handleInvestment = async (req, res) => {
  let data = "";

  req.on("data", chunk => {
    data += chunk;
  });

  req.on("end", async () => {
    try {
      // Parse request body
      data = JSON.parse(data);

      // Validate investment amount
      validateInvestment(data.amount);

      // Get the latest gold price
      const prices = await getGoldPrices();
      const latestGoldPrice = prices[prices.length - 1].price;

      // Create the investment
      const investment = {
        id: generateId(),
        investmentAmount: data.amount,
        goldPrice: latestGoldPrice,
        goldWeight: calculateGoldWeight(data.amount, latestGoldPrice),
        timestamp: Date.now(),
      };

      // Save investment
      await saveInvestment(investment);

      investmentEvents.emit("investment.created", investment);

      // Send success response
      sendJSONResponse(res, 201, {
        message: "Investment created successfully.",
        investment,
      });
    } catch (error) {
      console.error(error);

      sendJSONResponse(res, error.statusCode || 500, {
        message: error.statusCode
          ? error.message
          : "Something went wrong. Please try again later.",
      });
    }
  });
};
