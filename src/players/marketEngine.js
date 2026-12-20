export const scenarios = [
  { id: "trend", name: "Trend Trail", description: "Follow a rising market and watch for pullbacks.", prices: [100, 103, 106, 104, 109, 113, 110, 115, 118, 114, 120, 123] },
  { id: "volatile", name: "Volatility Valley", description: "Explore sharp swings and the cost of timing.", prices: [100, 112, 96, 105, 88, 101, 119, 108, 92, 106, 99, 111] },
];

export const initialAccount = () => ({ step: 0, cash: 1000000, units: 0, history: [] });
export const priceAt = (scenario, step) => scenario.prices[step] * 100;
export const feeFor = (amount) => Math.ceil(amount * 0.001);

export function trade(account, scenario, side, quantity) {
  if (!["buy", "sell"].includes(side) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1000) {
    throw new Error("Enter a whole quantity between 1 and 1,000.");
  }
  const price = priceAt(scenario, account.step);
  const amount = price * quantity;
  const fee = feeFor(amount);
  if (side === "buy" && account.cash < amount + fee) throw new Error("Not enough practice cash, including the fee.");
  if (side === "sell" && account.units < quantity) throw new Error("You do not own enough units to sell.");
  return {
    ...account,
    cash: account.cash + (side === "buy" ? -amount - fee : amount - fee),
    units: account.units + (side === "buy" ? quantity : -quantity),
    history: [{ side, quantity, price, fee, step: account.step }, ...account.history],
  };
}

export const accountValue = (account, scenario) => account.cash + account.units * priceAt(scenario, account.step);
