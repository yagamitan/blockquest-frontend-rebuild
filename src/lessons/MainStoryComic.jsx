import "./course-polish.css";
import ComicFrame from "./ComicFrame";

const dialogue = {
  18: [
    ["Sean", "Where is the exchange cashier?", "Mr. B", "Meet the contracts. They never ask for a lunch break."],
    ["Nori", "These pools hold real reserves in the example.", "Sean", "So the pool is not an infinite treasure chest?"],
    ["Sean", "Can I take every coin at the first price?", "Mr. B", "The reserve ratio changes as you trade."],
    ["Nori", "The quote moved while we waited.", "Mr. B", "Check the minimum output and the network fee."],
    ["Sean", "The logo looks familiar.", "Wendy", "Verify the official app and token contract anyway."],
    ["Sean", "Fees make it free money?", "Mr. B", "Compare the pool position with holding. Risk is still invited."]
  ],
  19: [
    ["Sean", "Who pays the lending interest?", "Mr. B", "Borrowers can pay interest. Find the source of yield."],
    ["Nori", "Collateral is falling in value.", "Sean", "Then the loan's safety margin is shrinking."],
    ["Sean", "What is that liquidation line?", "Mr. B", "A threshold set by the protocol. A very strict door guard."],
    ["Wendy", "This reward comes from token incentives.", "Mr. B", "Its value can change. Shiny banners promise nothing."],
    ["Nori", "The price feed stopped updating.", "Sean", "That could affect the collateral checks."],
    ["Sean", "I read the withdrawal rules!", "Mr. B", "A remarkable achievement. Keep the checklist."]
  ],
  2: [
    ["Sean", "The transfer is sent. Are we done?", "Mr. B", "Sent is the opening scene. The network still has work to do."],
    ["Nori", "This node is checking the signature.", "Sean", "So the network can verify it without seeing my private key?"],
    ["Sean", "Change one block and the links change too?", "Mr. B", "Exactly. Try rewriting history without anyone noticing."],
    ["Sean", "Why are all those machines competing?", "Mr. B", "Proof of work makes block production costly. Your toaster is underqualified."],
    ["Nori", "These validators have committed stake.", "Mr. B", "They follow protocol rules and can face penalties for violations."],
    ["Sean", "Why did the fee jump?", "Mr. B", "Demand and computational work matter. Read the estimate first."],
    ["Nori", "Two recent histories are competing.", "Sean", "I'll wait for the network's settlement rules."],
    ["Sean", "The explorer says finalized. Snack time?", "Mr. B", "A rare instance of you waiting correctly."]
  ],
  15: [
    ["Sean", "My wallet looks empty!", "Mr. B", "Check the network and address before declaring a tragedy."],
    ["Sean", "A quick photo of my backup?", "Mr. B", "No cloud scrapbook for your recovery phrase, please."],
    ["Nori", "This device keeps keys offline.", "Mr. B", "Still check the destination on its screen."],
    ["Sean", "Same ticker, different gates?", "Nori", "Check the network, asset and any required memo."],
    ["Sean", "Free lantern from support?", "Mr. B", "The price is your recovery phrase. Terrible bargain."],
    ["Nori", "This approval is unlimited.", "Mr. B", "Review the spender and allowance before signing."],
    ["Sean", "A new password fixes a stolen key?", "Mr. B", "The old key remains exposed. Follow a trusted recovery plan."],
    ["Sean", "My security checklist is ready.", "Mr. B", "Excellent. I shall reward you with one whole nod."]
  ],
  16: [
    ["Sean", "Who gets to write the next block?", "Mr. B", "The protocol defines who can propose and how others verify."],
    ["Nori", "The previous hash no longer matches.", "Sean", "Someone edited the practice block again!"],
    ["Sean", "Mining is a race?", "Mr. B", "A costly search for a valid proof. Nodes still check the result."],
    ["Nori", "These validators have stake.", "Mr. B", "Their duties and penalties depend on the protocol."],
    ["Sean", "Why did a failed action cost gas?", "Mr. B", "Execution consumed resources even though state changes reverted."],
    ["Nori", "The newest block has a rival.", "Mr. B", "Wait for the network's required settlement state."],
    ["Sean", "Can we compare the two histories?", "Nori", "Only after checking the network's consensus rules."],
    ["Sean", "I understand finality now.", "Mr. B", "And here I thought patience was a myth."]
  ],
  17: [
    ["Sean", "That token costs only two dollars!", "Mr. B", "First ask how many units are circulating."],
    ["Nori", "Price times circulating supply.", "Sean", "That's the market cap estimate!"],
    ["Nori", "Some units are still locked.", "Mr. B", "Total supply and circulating supply can differ."],
    ["Sean", "The FDV is ten times higher?", "Mr. B", "Check the supply assumption behind that number."],
    ["Wendy", "The unlock calendar has a big date.", "Sean", "More available supply could affect selling pressure."],
    ["Sean", "Can I sell the whole stack here?", "Mr. B", "Check market depth. The last price is no promise."],
    ["Nori", "These two tokens have the same price.", "Sean", "Their supply and liquidity tell different stories."],
    ["Sean", "So one number cannot tell the story.", "Mr. B", "Finally, a plot twist with good research."]
  ]
};

export function SceneLoading() {
  return <div className="course-scene-loading bq-scene-transition" role="img" aria-label="Loading the next scene">
    <div className="bq-scene-transition__poses" aria-hidden="true">
      {[0, 1, 2, 3].map(i => <img key={i} src={`/images/mr-b-loading-${i}.png`} alt="" style={{ animationDelay: `${i * .9}s` }} />)}
    </div>
    <div className="bq-scene-transition__track" aria-hidden="true"><span /></div>
    <strong aria-hidden="true">Loading<span className="bq-scene-transition__dots">.........</span></strong>
  </div>;
}

export default function MainStoryComic({ order, section }) {
  const lines = dialogue[order];
  if (!lines || section >= lines.length) return null;
  const index = Math.min(section, lines.length - 1);
  return <aside className="course-story" aria-label="Illustrated story">
    <ComicFrame src={`/images/course-scenes/${order}-${index}.jpg`} alt={`BlockQuest story scene ${section + 1}`} dialogue={lines[index]} />
  </aside>;
}
