const RATES = {
  USD: 1,
  UZS: 12500,
  RUB: 95,
};

export function toUSD(amount, currency) {
  if (currency === "USD") return amount;
  return amount / RATES[currency];
}

export function fromUSD(usdAmount, currency) {
  if (currency === "USD") return Math.round(usdAmount);
  return Math.round(usdAmount * RATES[currency]);
}

export function formatCurrency(amount, currency) {
  const symbols = { USD: "$", UZS: "сўм", RUB: "₽" };
  return `${symbols[currency] || ""} ${amount.toLocaleString("ru-RU")}`;
}

export function getCurrencySymbol(currency) {
  const symbols = { USD: "$", UZS: "сўм", RUB: "₽" };
  return symbols[currency] || currency;
}
