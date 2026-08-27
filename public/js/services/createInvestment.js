import { showErrorMessage } from "../utils/showErrorMessage.js";

export const createInvestment = async investment => {
  try {
    const response = await fetch("/api/investments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(investment),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create investment.");
    }

    return data;
  } catch (error) {
    console.error("Error:", error.message);
    showErrorMessage(error.message);
  }
};
