export const validateInvestment = amount => {
  if (typeof amount !== "number") {
    const error = new Error("Investment amount must be a number.");
    error.statusCode = 400;
    throw error;
  }

  if (!Number.isFinite(amount)) {
    const error = new Error("Investment amount must be a finite number.");
    error.statusCode = 400;
    throw error;
  }

  if (amount <= 0) {
    const error = new Error("Investment amount must be greater than zero.");
    error.statusCode = 400;
    throw error;
  }

  return amount;
};
