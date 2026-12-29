import { useState } from "react";
import { lessonLabs } from "./labCases";
import "./course-polish.css";

const labs = {
  defi: [
    ["A swap is large relative to a small pool.", "Check the expected price impact.", "A large trade changes the pool's reserve ratio."],
    ["A lender's collateral drops sharply.", "Check the liquidation threshold.", "Collateral value and debt determine the position's safety."],
    ["A protocol advertises a high annual rate.", "Investigate the source and risks of yield.", "Rates can change and incentives may lose value."]
  ],
  main: [
    ["A transaction is submitted but not yet included in a block.", "Wait for inclusion and check its status.", "A submitted transaction can still be pending."],
    ["Two blocks compete for the latest position.", "Check the network's consensus and finality rules.", "Different networks settle competing histories differently."],
    ["A busy Ethereum network raises the fee estimate.", "Review gas usage and the current fee estimate.", "Gas measures work, while the effective gas price affects cost."],
    ["A stranger asks for a wallet recovery phrase.", "Keep it secret and verify support independently.", "A recovery phrase can give someone control of the wallet."],
    ["A token costs $2 and has 10 million circulating units.", "Its circulating market cap is $20 million.", "Price multiplied by circulating supply gives the estimate."],
    ["A project announces a large token unlock.", "Check the schedule and demand before drawing conclusions.", "An unlock can increase available supply without guaranteeing a price move."]
  ],
  bitcoin: [
    ["A miner presents a block with a valid proof but an invalid payment.", "Full nodes reject the block.", "Proof of work cannot override transaction validity."],
    ["A payment has entered the latest Bitcoin block.", "Consider the required confirmation depth.", "Recent blocks can be replaced during a reorganization."],
    ["Two payments have different transaction weights.", "Compare weight and fee rate.", "Bitcoin fees depend on transaction size and the offered rate."]
  ],
  ethereum: [
    ["A swap reverts after a price condition fails.", "Check the receipt and gas cost.", "Reverted execution can still consume gas."],
    ["A site asks for unlimited token allowance.", "Review the spender and required amount.", "An allowance may remain after the tab closes."],
    ["A rollup withdrawal is still pending.", "Check its bridge and settlement rules.", "Withdrawal timing depends on the rollup design."]
  ],
  wallets: [
    ["An account called Support requests your recovery phrase.", "Refuse and verify through official channels.", "Support should never need your recovery phrase."],
    ["A hardware wallet shows a different destination from your computer.", "Stop and investigate the discrepancy.", "The device display is an important independent check."],
    ["An exchange accepts a token on only one network.", "Verify the network and any required memo.", "Matching tickers alone do not establish compatibility."]
  ],
  tokenomics: [
    ["A token costs $3 with 20 million circulating units.", "Market cap is $60 million.", "Multiply the price by circulating supply."],
    ["A project issues 1 million units and burns 400,000.", "Net supply increases by 600,000.", "Subtract burns from issuance."],
    ["A large unlock is scheduled next month.", "Compare the unlock with demand and liquidity.", "An unlock can affect supply without guaranteeing a price decline."]
  ],
  trading: [
    ["A limit buy is below the current best ask.", "It may wait unfilled.", "A limit sets a price boundary and does not guarantee execution."],
    ["A $100 margin position has $500 exposure and falls 4%.", "The loss is about $20 before fees.", "Calculate the price move against exposure."],
    ["A strategy works perfectly on one historical sample.", "Test on unseen data and include costs.", "Overfitting can make historical results misleading."]
  ],
  networks: [
    ["Two networks use similar address formats.", "Verify the destination network explicitly.", "A familiar address format does not prove network compatibility."],
    ["A wrapped asset appears on another chain.", "Check its custody and redemption model.", "Wrapped representations can introduce additional risks."],
    ["A bridge advertises very fast transfers.", "Check its verification and withdrawal rules.", "Speed alone cannot establish security."]
  ]
};

export default function ConceptLab({ path = "main", section = 0, order }) {
  const cases = lessonLabs[order] || labs[path] || labs.main;
  const [choice, setChoice] = useState(null);
  const [revealed, setRevealed] = useState(false);
  if (section >= cases.length) return null;
  const [scene, answer, reason] = cases[section % cases.length];
  const options = section % 2
    ? ["Rely on the headline alone.", answer]
    : [answer, "Assume the first impression is enough."];
  return <section className="concept-lab" aria-label="Interactive field lab">
    <p className="concept-lab__kicker">FIELD LAB · NO SCORE</p>
    <h3>Try the scenario</h3>
    <p>{scene}</p>
    <div className="concept-lab__options">
      {options.map((option) => <button key={option} type="button"
        aria-pressed={choice === option} onClick={() => { setChoice(option); setRevealed(false); }}>
        {option}
      </button>)}
    </div>
    <button className="concept-lab__reveal" type="button" disabled={!choice}
      onClick={() => setRevealed(true)}>Reveal insight</button>
    {revealed && <p role="status" className="concept-lab__feedback">
      {choice === answer ? "Good call. " : "A useful clue to revisit. "}{reason}
    </p>}
  </section>;
}
