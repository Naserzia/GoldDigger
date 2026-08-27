import { investmentEvents } from "../events/investmentEvents.js";
import { sendInvestmentEmail } from "../services/emailService.js";

investmentEvents.on("investment.pdf.generated", investment => {
  console.log(`PDF generated for: ${investment.id}`);
  sendInvestmentEmail(investment);
});
