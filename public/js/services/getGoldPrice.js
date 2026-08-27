export const getGoldPrices = async () => {
  const response = await fetch("/api/gold-price");
  if (!response.ok) {
    throw new Error("Failed to fetch gold prices");
  }
  return response.json();
};
