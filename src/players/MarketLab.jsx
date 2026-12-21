import { accountStorage } from "./accountStorage";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { accountValue, feeFor, initialAccount, priceAt, scenarios, trade } from "./marketEngine";
import "./market-lab.css";

const storageKey = "blockquest-market-lab-v1";
const money = (cents) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

function loadLab() {
  const fresh = { selected: scenarios[0].id, accounts: Object.fromEntries(scenarios.map((s) => [s.id, initialAccount()])) };
  try {
    const saved = JSON.parse(accountStorage.getItem(storageKey));
    if (!saved) return fresh;
    for (const scenario of scenarios) {
      const a = saved.accounts?.[scenario.id];
      if (a && Number.isSafeInteger(a.step) && a.step >= 0 && a.step < scenario.prices.length &&
        Number.isSafeInteger(a.cash) && a.cash >= 0 && Number.isSafeInteger(a.units) && a.units >= 0 && Array.isArray(a.history)) {
        fresh.accounts[scenario.id] = a;
      }
    }
    if (scenarios.some((s) => s.id === saved.selected)) fresh.selected = saved.selected;
  } catch { return fresh; }
  return fresh;
}

function PriceChart({ scenario, step }) {
  const prices = scenario.prices.slice(0, step + 1);
  const low = Math.min(...prices) - 2;
  const high = Math.max(...prices) + 2;
  const points = prices.map((price, i) => [
    48 + i * (570 / (scenario.prices.length - 1)),
    168 - ((price - low) / (high - low)) * 140,
  ]);
  const last = points[points.length - 1];
  return <svg className="market-chart" viewBox="0 0 640 200" role="img"
    aria-label={`Price chart, current price ${money(priceAt(scenario, step))}, round ${step + 1}`}>
    {[0, 1, 2, 3].map((i) => <g key={i}>
      <line x1="48" x2="618" y1={28 + i * 46.7} y2={28 + i * 46.7} stroke="#34535a" strokeDasharray="4 5" />
      <text x="40" y={32 + i * 46.7} textAnchor="end" fill="#b3c7c7" fontSize="11">
        {(high - i * (high - low) / 3).toFixed(0)}
      </text>
    </g>)}
    <polyline points={points.map((p) => p.join(",")).join(" ")} fill="none" stroke="#50dfc3" strokeWidth="3" strokeLinejoin="round" />
    <circle cx={last[0]} cy={last[1]} r="5" fill="#f5c96c" />
    <text x="48" y="194" fill="#b3c7c7" fontSize="11">Round 1</text>
    <text x="618" y="194" textAnchor="end" fill="#b3c7c7" fontSize="11">Round {scenario.prices.length}</text>
  </svg>;
}

export default function MarketLab() {
  const [lab, setLab] = useState(loadLab);
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");
  const [resetting, setResetting] = useState(false);
  const scenario = scenarios.find((s) => s.id === lab.selected);
  const account = lab.accounts[scenario.id];
  const price = priceAt(scenario, account.step);
  const value = accountValue(account, scenario);
  const lastRound = account.step === scenario.prices.length - 1;
  const amount = Number(quantity) * price;

  useEffect(() => {
    try { accountStorage.setItem(storageKey, JSON.stringify(lab)); } catch { return; }
  }, [lab]);

  function updateAccount(next) {
    setLab((previous) => ({ ...previous, accounts: { ...previous.accounts, [scenario.id]: next } }));
  }
  function placeTrade(side) {
    try {
      updateAccount(trade(account, scenario, side, Number(quantity)));
      setMessage(`${side === "buy" ? "Bought" : "Sold"} ${quantity} BQX units at ${money(price)} each.`);
    } catch (error) { setMessage(error.message); }
  }
  function nextRound() {
    if (lastRound) return;
    updateAccount({ ...account, step: account.step + 1 });
    setMessage("The next market price is now available.");
  }

  return <section className="feature-page market-lab">
    <p className="feature-kicker">BLOCKQUEST · PRACTICE LAB</p>
    <h1>Market Practice Lab</h1>
    <p>Explore price changes with fictional BQX units and practice cash. No real orders or market data.</p>
    <div className="market-scenarios" aria-label="Practice scenarios">
      {scenarios.map((s) => <button key={s.id} aria-pressed={s.id === scenario.id}
        onClick={() => { setLab({ ...lab, selected: s.id }); setMessage(""); setResetting(false); }}>
        {s.name}
      </button>)}
    </div>
    <div className="market-layout">
      <article className="feature-card">
        <p className="feature-kicker">Round {account.step + 1} / {scenario.prices.length}</p>
        <h2>{scenario.name}</h2><p>{scenario.description}</p>
        <strong className="market-price">{money(price)} <small>per BQX</small></strong>
        <PriceChart scenario={scenario} step={account.step} />
        <button onClick={nextRound} disabled={lastRound}>{lastRound ? "Scenario complete" : "Advance one round →"}</button>
      </article>
      <article className="feature-card">
        <p className="feature-kicker">Practice wallet</p><h2>Place a practice order</h2>
        <dl className="market-stats">
          <div><dt>Cash</dt><dd>{money(account.cash)}</dd></div>
          <div><dt>BQX units</dt><dd>{account.units}</dd></div>
          <div><dt>Portfolio value</dt><dd>{money(value)}</dd></div>
          <div><dt>Change from start</dt><dd>{money(value - 1000000)}</dd></div>
        </dl>
        <label className="market-quantity">Whole units
          <input type="number" min="1" max="1000" step="1" value={quantity}
            onChange={(e) => setQuantity(e.target.value)} />
        </label>
        <p>Estimated fee (0.1%) · {Number.isSafeInteger(Number(quantity)) && Number(quantity) > 0 && Number(quantity) <= 1000 ? money(feeFor(amount)) : "—"}</p>
        <div className="market-actions">
          <button onClick={() => placeTrade("buy")}>Buy BQX</button>
          <button onClick={() => placeTrade("sell")}>Sell BQX</button>
        </div>
        {message && <p role="status">{message}</p>}
      </article>
    </div>
    <article className="feature-card market-history">
      <h2>Order history</h2>
      {account.history.length ? <ul>{account.history.map((entry, i) =>
        <li key={i}>Round {entry.step + 1} · {entry.side === "buy" ? "Bought" : "Sold"} {entry.quantity} BQX at {money(entry.price)} · Fee {money(entry.fee)}</li>
      )}</ul> : <p>No orders yet.</p>}
      {resetting ? <div className="market-actions">
        <button onClick={() => { updateAccount(initialAccount()); setResetting(false); setMessage("Scenario reset."); }}>Confirm reset</button>
        <button onClick={() => setResetting(false)}>Cancel</button>
      </div> : <button onClick={() => setResetting(true)}>Reset this scenario</button>}
      <p>Practice sessions are saved in this browser.</p>
    </article>
    <Link to="/practice">← Back to Practice Arena</Link>
  </section>;
}
