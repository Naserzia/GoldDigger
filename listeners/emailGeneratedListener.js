import { investmentEvents } from "../events/investmentEvents.js";

investmentEvents.on("investment.email.sent", investment => {
  console.log(`Email Sent!`);
});
