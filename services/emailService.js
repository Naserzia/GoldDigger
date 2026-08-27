import { investmentEvents } from "../events/investmentEvents.js";

export const sendInvestmentEmail = investment => {
  console.log(`
📧 Sending investment confirmation...

To: customer@example.com

Investment ID: ${investment.id}
Amount: ${investment.investmentAmount}
Gold Weight: ${investment.goldWeight}
Gold Price: ${investment.goldPrice}

        `);

  investmentEvents.emit("investment.email.sent", investment);
};
