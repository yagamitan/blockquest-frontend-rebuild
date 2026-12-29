import ComicFrame from "./ComicFrame";
import { expandedDialogue } from "./expanded-dialogue.js";
import "./chapter-comics.css";

const replies = {
  30: [
    ["Wendy", "The site is a doorway. Your wallet holds the signing key.", "Sean", "So opening the door is not handing over the key."],
    ["Nori", "The connection can reveal an address.", "Wendy", "And a signature may authorize a separate action."],
    ["Sean", "The request lists an amount this time.", "Mr. B", "Read it before you approve. Tiny print has big ambitions."],
    ["Ava", "The contract can remain online while the site is down.", "Nori", "We need a working interface to use it comfortably."],
    ["Sean", "The vote passed. Who executes it?", "Ava", "Check the governance rules and any timelock."],
  ],
  31: [
    ["Sean", "The code took my joke literally.", "Mr. B", "A contract follows its instructions, including the awkward ones."],
    ["Nori", "Reading state is different from changing it.", "Ethereum Guide", "A transaction can change state after execution."],
    ["Puddle", "The state reverted, but computation happened.", "Sean", "Even a failed spell has a gas bill."],
    ["Wendy", "That allowance lets the spender move tokens.", "Sean", "I will check the limit before signing."],
    ["Mr. B", "An upgrade key can change the rules.", "Wendy", "We should inspect who controls that key."],
  ],
  32: [
    ["Nori", "The pictures match. The token IDs do not.", "Sean", "My two dragons are distinct tokens, then."],
    ["Mr. B", "Some standards track many units per ID.", "Nori", "That makes batch transfers possible."],
    ["Wendy", "The image link can fail while the token remains.", "Sean", "My dragon needs a reliable host."],
    ["Mira", "Ownership alone does not grant copyright.", "Sean", "Dragon hat business paused for license review."],
    ["Mr. B", "An approval can cover a whole collection.", "Nori", "I will verify the operator before granting it."],
  ],
  33: [
    ["Mr. B", "A wallet may query an RPC service.", "Sean", "That service answers my balance questions."],
    ["Wendy", "Pruned nodes may not retain every old record.", "Nori", "An archive service can provide historical state."],
    ["Sean", "Peers pass messages along to other peers.", "Mr. B", "And each node checks what it receives."],
    ["Solana Guide", "A validator has protocol duties beyond reading.", "Sean", "My laptop can still verify useful data."],
    ["Nori", "The endpoint is responding again.", "Wendy", "Check the data and provider before relying on it."],
  ],
  34: [
    ["Bitcoin Guide", "An inscription puts content in transaction data.", "Sean", "The ordinal index helps identify its location."],
    ["Mr. B", "Different indexers may interpret data differently.", "Nori", "I will compare the rules at the same block height."],
    ["Bitcoin Guide", "Runes track balances in transaction outputs.", "Sean", "So I need a compatible wallet."],
    ["Mr. B", "Fees depend on demand and transaction size.", "Sean", "Next time the dragon pays its own postage."],
    ["Bitcoin Guide", "Lightning uses payment channels.", "Sean", "And a route needs enough available liquidity."],
  ],
  35: [
    ["Ethereum Guide", "An upgrade changes protocol rules.", "Sean", "My wallet update was only one piece."],
    ["Puddle", "Rollups can post data in blobs.", "Mr. B", "The data has a limited availability period."],
    ["Ethereum Guide", "Sampling helps check data availability.", "Sean", "Still not a cake tasting appointment."],
    ["Puddle", "A withdrawal may depend on proofs or a delay.", "Sean", "I will check the route before taking it."],
    ["Wendy", "The bridge's controls matter as much as its speed.", "Mr. B", "A shiny bridge can still have a risky key."],
  ],
  36: [
    ["Bitcoin Guide", "Bitcoin tracks unspent transaction outputs.", "Ethereum Guide", "Ethereum tracks accounts and contract state."],
    ["Solana Guide", "Independent account access can run in parallel.", "Nori", "Conflicting writes still need coordination."],
    ["Ava", "Avalanche networks can choose distinct rules.", "Mr. B", "Interoperability adds its own trust assumptions."],
    ["Wendy", "A matching ticker does not prove matching custody.", "Sean", "I will check the asset on each network."],
    ["Mira", "A roadmap describes plans, not delivery.", "Tally", "Compare shipped releases with actual network use."],
  ],
};

export default function ChapterComics({ order, section }) {
  const first = expandedDialogue[order]?.[section];
  const second = replies[order]?.[section];
  if (!first || !second) return null;
  const firstImage = order < 34 && section === 0
    ? `/images/main-field-${order}.png`
    : `/images/chapter-comics/${order}-${section}-a.jpg`;
  return <aside className="chapter-pair" aria-label="Connected chapter comics">
    <ComicFrame src={firstImage} alt="The crew investigates the lesson topic" dialogue={first} />
    <ComicFrame src={`/images/chapter-comics/${order}-${section}-b.jpg`} alt="The crew follows up on the discovery" dialogue={second} />
  </aside>;
}
