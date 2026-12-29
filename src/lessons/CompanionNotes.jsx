import StudioPortrait from "../players/StudioPortrait";
import { useLanguage } from "../language/language-hooks";
import "./companion-notes.css";

const notes = {
  34: [["Bitcoin Guide", "Ordinal software tracks inscriptions."], ["Nori", "Indexers interpret BRC-20 operations."]],
  35: [["Ethereum Guide", "Protocol upgrades require compatible nodes."], ["Puddle", "Rollup security depends on its design."]],
  36: [["Solana Guide", "Independent account access enables parallel execution."], ["Ava", "Avalanche L1s can set validator rules."]],
  1: [["Ava", "A shared ledger is a record. Follow who checks it."], ["Bitcoin Guide", "Bitcoin is one example of a crypto asset."], ["Nori", "Public records can reveal activity without revealing a name."]],
  2: [["Nori", "Peers relay blocks. Each node can check the rules."], ["Bitcoin Guide", "Proof of work makes proposing blocks costly."], ["Ethereum Guide", "Ethereum uses proof of stake today."]],
  15: [["Wendy", "Keep recovery phrases private and offline."], ["Nori", "Check the destination network before sending."], ["Wendy", "A familiar logo can hide a phishing request."]],
  16: [["Bitcoin Guide", "Miners propose blocks with proof of work."], ["Ethereum Guide", "Validators help agree on blocks using stake."], ["Ava", "Finality depends on the network's rules."]],
  17: [["Mira", "Market cap uses circulating supply, not just price."], ["Tally", "An unlock may add selling pressure. The outcome is uncertain."], ["Sol", "Check market depth before assuming an exit price."]],
  18: [["Puddle", "A pool's reserves affect the price of a swap."], ["Sol", "A quoted price can change before execution."], ["Wendy", "Verify the contract before approving a swap."]],
  19: [["Tally", "Collateral can be liquidated if its value falls too far."], ["Puddle", "Yield can come from borrowers or token incentives."], ["Mira", "Check the source of yield and the risks behind it."]],
  30: [["Ava", "A dApp can use both a hosted website and an on-chain contract."], ["Wendy", "Connecting a wallet does not approve every request."], ["Nori", "A signature and a transaction serve different purposes."]],
  31: [["Ethereum Guide", "Gas measures execution work on Ethereum."], ["Puddle", "A failed swap can still consume gas."], ["Wendy", "Check the spender and amount in a token approval."]],
  32: [["Nori", "A token ID only identifies a token within its contract."], ["Wendy", "Check the license before using the artwork."], ["Mira", "Reported trading volume can include wash trading."]],
  33: [["Nori", "A full node checks data against protocol rules."], ["Solana Guide", "Node roles and hardware needs vary across networks."], ["Ava", "An RPC endpoint lets applications request node services."]],
};

const branchNotes = {
  bitcoin: [["Bitcoin Guide", "Check confirmations and the network's rules."], ["Nori", "Nodes independently verify blocks."]],
  ethereum: [["Ethereum Guide", "ETH pays for execution on Ethereum."], ["Wendy", "Review permissions before signing."]],
  wallets: [["Wendy", "Never share a recovery phrase."], ["Nori", "Verify the network and destination."]],
  markets: [["Mira", "Read supply and liquidity together."], ["Tally", "A chart cannot guarantee the next move."]],
  trading: [["Sol", "A limit order specifies a price, not a guaranteed fill."], ["Tally", "Leverage magnifies losses as well as gains."]],
  defi: [["Puddle", "Pool reserves affect swap prices."], ["Tally", "Check collateral and liquidation risks."]],
  web3: [["Ava", "Check which parts of an app run on-chain."], ["Wendy", "Read the signature request carefully."]],
  nft: [["Mira", "Volume alone does not prove genuine demand."], ["Wendy", "Token ownership does not automatically grant copyright."]],
  nodes: [["Nori", "Peers relay data while full nodes verify it."], ["Solana Guide", "Infrastructure requirements vary by network."]],
};

export default function CompanionNotes({ order, path, section }) {
  const { t } = useLanguage();
  const entries = path === "main" ? notes[order] : branchNotes[path];
  if (!entries) return null;
  const [name, line] = entries[section % entries.length];
  return <aside className="companion-note">
    <StudioPortrait name={name} className="companion-note__portrait" />
    <div><small>{t("Crew briefing")}</small><strong>{name}</strong><p>{t(line)}</p></div>
  </aside>;
}
