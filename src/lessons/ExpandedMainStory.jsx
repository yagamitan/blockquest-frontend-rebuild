import { useState } from "react";
import ComicFrame from "./ComicFrame";
import StudioPortrait from "../players/StudioPortrait";
import { useLanguage } from "../language/language-hooks";
import "./expanded-story.css";

const scenes = {
  34: [
    ["Sean", "My dragon is inside Bitcoin?", "Bitcoin Guide", "The content is in transaction data. Ordinal software tracks it."],
    ["Nori", "These balances disagree.", "Mr. B", "Compare indexer rules and block heights before trusting either."],
    ["Sean", "Can I send a rune like any ordinary coin?", "Bitcoin Guide", "Use a wallet that understands its output balances."],
    ["Sean", "The postage costs more than the dragon!", "Mr. B", "Block space is busy. Your dragon has expensive taste."],
    ["Sean", "Can my coffee travel through Lightning?", "Bitcoin Guide", "Payment channels have their own liquidity rules."],
  ],
  35: [
    ["Sean", "I updated my wallet. Is the network upgraded?", "Ethereum Guide", "Nodes also need compatible protocol software."],
    ["Puddle", "I packed many receipts into one batch.", "Mr. B", "Blobs help rollups publish data for less overhead."],
    ["Sean", "Are we sampling the cake?", "Ethereum Guide", "Data sampling. Please keep your hands off the instrument."],
    ["Sean", "Why is the exit taking so long?", "Puddle", "Check the rollup's proof and withdrawal rules."],
    ["Wendy", "That bridge has an upgrade key.", "Mr. B", "Check who controls it before crossing."],
  ],
  36: [
    ["Bitcoin Guide", "I track unspent outputs.", "Ethereum Guide", "I work with account state and contracts."],
    ["Solana Guide", "These tasks use different accounts.", "Nori", "They can run in parallel if access does not conflict."],
    ["Ava", "This outpost sets its own validator rules.", "Mr. B", "Then who guards the messages between outposts?"],
    ["Wendy", "The ticker matches on both chains.", "Sean", "That does not prove the assets share the same custody."],
    ["Mira", "The roadmap looks exciting.", "Tally", "Check release notes and actual usage before drawing conclusions."],
  ],

  30: [
    ["Sean", "This looks like a normal website.", "Mr. B", "The interesting part is who approves the action."],
    ["Sean", "I connected. Did I approve everything?", "Wendy", "Read the next request before signing."],
    ["Sean", "It says just sign here.", "Mr. B", "A marvelous description of absolutely nothing."],
    ["Nori", "The gallery is offline, but the record remains.", "Ava", "The interface and the contract live in different places."],
    ["Sean", "The community voted. All done?", "Ava", "Check who can still change the rules."],
  ],
  31: [
    ["Sean", "Does the contract understand sarcasm?", "Mr. B", "It barely understands mine."],
    ["Nori", "I can read the balance for free here.", "Ethereum Guide", "Changing state takes a transaction."],
    ["Sean", "The swap failed. Free trip?", "Puddle", "The receipt says gas was used. Even failed swaps can cost gas."],
    ["Sean", "One small swap, one enormous allowance?", "Mr. B", "Read the spender and limit, adventurer."],
    ["Wendy", "Who holds the upgrade key?", "Sean", "That seems like a rather important detail."],
  ],
  32: [
    ["Sean", "Two identical dragons!", "Mr. B", "Compare their contract and token IDs."],
    ["Nori", "One badge, a stack of tickets.", "Mr. B", "Different token standards can track them differently."],
    ["Sean", "My dragon vanished!", "Wendy", "Check its metadata and image host first."],
    ["Sean", "Time to sell dragon hats!", "Mira", "Show me the license before ordering a thousand."],
    ["Nori", "This gallery wants collection access.", "Mr. B", "A pretty frame is no reason to grant broad approval."],
  ],
  33: [
    ["Sean", "Is my wallet a full node?", "Mr. B", "It often asks a remote node for data."],
    ["Nori", "This node pruned old data.", "Wendy", "Use an archival service for the history you need."],
    ["Sean", "The same message reached two towers!", "Mr. B", "Peers relay it across the network."],
    ["Sean", "My laptop is verifying. Where is my reward?", "Solana Guide", "Verification alone does not make you a validator."],
    ["Wendy", "The wallet's data provider is down.", "Nori", "Check a trusted RPC endpoint and its trade-offs."],
  ],
};

export default function ExpandedMainStory({ order, section }) {
  const { t } = useLanguage();
  const [reveal, setReveal] = useState(false);
  const dialogue = scenes[order]?.[section];
  if (!dialogue) return null;
  return <aside className="expanded-story">
    {section === 0 && order < 34 ? <ComicFrame src={`/images/main-field-${order}.png`} alt="BlockQuest field scene" dialogue={dialogue} /> :
      <div className="expanded-story__dialogue">
        <div className="expanded-story__speaker"><StudioPortrait name={dialogue[0]} /><p><strong>{dialogue[0]}</strong> {t(dialogue[1])}</p></div>
        <button type="button" aria-expanded={reveal} onClick={() => setReveal(!reveal)}>
          {reveal ? t("Hide response") : t("Reveal response")} ↓
        </button>
        {reveal && <div className="expanded-story__speaker"><StudioPortrait name={dialogue[2]} /><p><strong>{dialogue[2]}</strong> {t(dialogue[3])}</p></div>}
      </div>}
  </aside>;
}
