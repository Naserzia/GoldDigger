import { investmentEvents } from "../events/investmentEvents.js";

export const generateInvestmentPDF = investment => {
  console.log("Generating PDF for: ", investment.id);

  investmentEvents.emit("investment.pdf.generated", { investment, pdfUrl });
};
