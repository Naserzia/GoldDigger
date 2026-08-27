import { investmentEvents } from "../events/investmentEvents.js";
import { generateInvestmentPDF } from "../services/pdfService.js";

investmentEvents.on("investment.created", async investment => {
  console.log("investment.created received:", investment.id);
  try {
    await generateInvestmentPDF(investment);
  } catch (error) {
    console.error("Listener error:", error);
  }
});
