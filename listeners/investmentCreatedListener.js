import { investmentEvents } from "../events/investmentEvents.js";
import { generateInvestmentPDF } from "../services/pdfService.js";

investmentEvents.on("investment.created", investment => {
  generateInvestmentPDF(investment);
});
