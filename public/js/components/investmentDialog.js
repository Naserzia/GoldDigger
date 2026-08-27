export const renderInvestmentDialog = createdInvestment => {
  // Investment dialog elements
  const investmentDialog = document.getElementById("investmentDialog");
  const dialogInvestmentAmount = document.getElementById(
    "dialog-investment-amount",
  );
  const dialogGoldPrice = document.getElementById("dialog-gold-price");
  const dialogGoldWeight = document.getElementById("dialog-gold-weight");
  const dialogInvestmentId = document.getElementById("dialog-investment-id");
  const dialogTimestamp = document.getElementById("dialog-timestamp");

  // Populate confirmation dialog
  dialogInvestmentAmount.textContent = `£${createdInvestment.investmentAmount.toLocaleString()}`;

  dialogGoldPrice.textContent = `£${createdInvestment.goldPrice.toLocaleString()}`;

  dialogGoldWeight.textContent = createdInvestment.goldWeight.toFixed(4);

  dialogInvestmentId.textContent = createdInvestment.id;

  dialogTimestamp.textContent = new Date(
    createdInvestment.timestamp,
  ).toLocaleString();

  // Show confirmation dialog
  investmentDialog.showModal();
};
