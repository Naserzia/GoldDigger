import { formatDate } from "./utils/formatDate.js";
import { getGoldPrices } from "./services/getGoldPrice.js";
import { createInvestment } from "./services/createInvestment.js";
import { renderInvestmentDialog } from "./components/investmentDialog.js";

// Gold price elements
const goldPricesContainer = document.getElementById("gold-prices-container");
const priceDisplay = document.getElementById("price-display");

// Investment form elements
const investmentForm = document.getElementById("investment-form");
const investmentAmount = document.getElementById("investment-amount");

const closeDialogButton = document.getElementById("close-dialog");
const investmentDialog = document.getElementById("investmentDialog");

// Handle investment submission
investmentForm.addEventListener("submit", async event => {
  event.preventDefault();

  const investment = {
    amount: Number(investmentAmount.value),
  };

  const response = await createInvestment(investment);

  // createInvestment() returns undefined when the request fails.
  if (!response) {
    return;
  }

  const createdInvestment = response.investment;

  investmentForm.reset();

  renderInvestmentDialog(createdInvestment);
  // Clear the investment form
});

// Close investment dialog
closeDialogButton.addEventListener("click", () => {
  investmentDialog.close();
});

// Render gold prices
const renderGoldPrice = async () => {
  try {
    const prices = await getGoldPrices();

    const latestGoldPrice = prices[prices.length - 1];

    priceDisplay.textContent = latestGoldPrice.price.toLocaleString();

    let data = "";

    prices.forEach(goldPrice => {
      const readableDate = formatDate(goldPrice.updatedAt);

      data += `
        <li class="gold-price-item">
          <div>
            <span class="price-label">Currency</span>
            <span>${goldPrice.currency}</span>
          </div>

          <div>
            <span class="price-label">Price</span>
            <strong>£${goldPrice.price.toLocaleString()}</strong>
          </div>

          <div>
            <span class="price-label">Unit</span>
            <span>${goldPrice.unit}</span>
          </div>

          <div>
            <span class="price-label">Updated</span>
            <span>${readableDate}</span>
          </div>
        </li>
      `;
    });

    goldPricesContainer.innerHTML = data;
  } catch (error) {
    console.error(error);

    goldPricesContainer.innerHTML = `
      <li class="error-message">
        Unable to load gold prices.
      </li>
    `;
  }
};

renderGoldPrice();
