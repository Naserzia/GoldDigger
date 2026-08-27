import { investmentEvents } from "../events/investmentEvents.js";
import { sendInvestmentEmail } from "../services/emailService.js";

investmentEvents.on("investment.pdf.generated", investment => {
  console.log("investment.pdf.generated received:", investment.id);
  try {
    sendInvestmentEmail(investment);
  } catch (error) {
    console.error("Error in pdfGeneratedListener:", error);
  }
});
